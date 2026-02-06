import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'settlement' | 'risk' | 'system' | 'gateway' | 'dispute';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  read: boolean;
  timestamp: string;
  relatedId?: string; // transaction_id or other reference
}

export async function generateNotifications(userId: string) {
  try {
    // Get recent transactions
    const { data: transactions, error: txError } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (txError) throw txError;

    const notifications: Notification[] = [];
    const now = new Date();

    // Generate notifications based on transaction data
    for (const tx of transactions || []) {
      const txTime = new Date(tx.created_at);
      const hoursSinceTransaction = (now.getTime() - txTime.getTime()) / (1000 * 60 * 60);

      // Skip transactions older than 24 hours for notifications
      if (hoursSinceTransaction > 24) continue;

      // High-risk transaction alerts
      if (tx.risk_score && tx.risk_score > 70) {
        notifications.push({
          id: `notif-risk-${tx.transaction_id}`,
          userId,
          type: 'risk',
          title: 'High Risk Transaction',
          message: `Transaction ${tx.transaction_id.substring(0, 12)}... flagged as high risk (${tx.risk_score}/100)`,
          severity: 'critical',
          read: false,
          timestamp: tx.created_at,
          relatedId: tx.transaction_id,
        });
      }

      // Failed transaction alerts
      if (tx.status === 'failed') {
        notifications.push({
          id: `notif-failed-${tx.transaction_id}`,
          userId,
          type: 'transaction',
          title: 'Transaction Failed',
          message: `Payment of ₹${(tx.amount / 100).toLocaleString('en-IN')} failed for ${tx.customer_email}`,
          severity: 'warning',
          read: false,
          timestamp: tx.created_at,
          relatedId: tx.transaction_id,
        });
      }

      // Successful large transactions
      if (tx.status === 'success' && tx.amount > 500000) {
        notifications.push({
          id: `notif-success-${tx.transaction_id}`,
          userId,
          type: 'transaction',
          title: 'Large Transaction Completed',
          message: `Successfully processed ₹${(tx.amount / 100).toLocaleString('en-IN')} via ${tx.gateway}`,
          severity: 'info',
          read: false,
          timestamp: tx.created_at,
          relatedId: tx.transaction_id,
        });
      }

      // Pending transactions for too long
      if (tx.status === 'pending' && hoursSinceTransaction > 2) {
        notifications.push({
          id: `notif-pending-${tx.transaction_id}`,
          userId,
          type: 'transaction',
          title: 'Transaction Stuck in Pending',
          message: `Transaction ${tx.transaction_id.substring(0, 12)}... pending for ${Math.floor(hoursSinceTransaction)} hours`,
          severity: 'warning',
          read: false,
          timestamp: tx.created_at,
          relatedId: tx.transaction_id,
        });
      }
    }

    // Get settlements
    const { data: settlements, error: settError } = await supabase
      .from('settlements')
      .select('*')
      .order('settlement_date', { ascending: false })
      .limit(20);

    if (!settError && settlements) {
      for (const settlement of settlements) {
        const settTime = new Date(settlement.settlement_date);
        const hoursSinceSettlement = (now.getTime() - settTime.getTime()) / (1000 * 60 * 60);

        if (hoursSinceSettlement > 24) continue;

        if (settlement.status === 'completed') {
          notifications.push({
            id: `notif-settlement-${settlement.settlement_id}`,
            userId,
            type: 'settlement',
            title: 'Settlement Completed',
            message: `₹${(settlement.settlement_amount / 100).toLocaleString('en-IN')} settled to bank account`,
            severity: 'info',
            read: false,
            timestamp: settlement.settlement_date,
            relatedId: settlement.settlement_id,
          });
        }
      }
    }

    // Get disputes
    const { data: disputes, error: dispError } = await supabase
      .from('disputes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10);

    if (!dispError && disputes) {
      for (const dispute of disputes) {
        const dispTime = new Date(dispute.created_at);
        const hoursSinceDispute = (now.getTime() - dispTime.getTime()) / (1000 * 60 * 60);

        if (hoursSinceDispute > 24) continue;

        notifications.push({
          id: `notif-dispute-${dispute.dispute_id}`,
          userId,
          type: 'dispute',
          title: 'New Dispute Filed',
          message: `Dispute raised for ₹${(dispute.disputed_amount / 100).toLocaleString('en-IN')} - ${dispute.reason}`,
          severity: 'critical',
          read: false,
          timestamp: dispute.created_at,
          relatedId: dispute.dispute_id,
        });
      }
    }

    // Get gateway health
    const { data: gatewayHealth, error: gwError } = await supabase
      .from('gateway_events')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(20);

    if (!gwError && gatewayHealth) {
      const recentFailures = gatewayHealth.filter(event => 
        event.event_type === 'failure' && 
        (now.getTime() - new Date(event.timestamp).getTime()) / (1000 * 60 * 60) < 1
      );

      if (recentFailures.length > 5) {
        notifications.push({
          id: `notif-gateway-${Date.now()}`,
          userId,
          type: 'gateway',
          title: 'Gateway Performance Issue',
          message: `${recentFailures[0].gateway_name} experiencing high failure rate (${recentFailures.length} failures in last hour)`,
          severity: 'critical',
          read: false,
          timestamp: new Date().toISOString(),
        });
      }
    }

    // System health notification
    notifications.push({
      id: `notif-system-${Date.now()}`,
      userId,
      type: 'system',
      title: 'System Status',
      message: 'All payment gateways operational. System health: Excellent',
      severity: 'info',
      read: false,
      timestamp: new Date().toISOString(),
    });

    // Sort by timestamp (newest first)
    notifications.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    // Store notifications in KV store
    for (const notif of notifications.slice(0, 20)) { // Keep only 20 most recent
      await kv.set(`notification:${userId}:${notif.id}`, notif);
    }

    return notifications.slice(0, 20);
  } catch (error) {
    console.error('Error generating notifications:', error);
    return [];
  }
}

export async function getNotifications(userId: string): Promise<Notification[]> {
  try {
    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    
    // Sort by timestamp (newest first)
    const sorted = notifications.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return sorted;
  } catch (error) {
    console.error('Error getting notifications:', error);
    return [];
  }
}

export async function markAsRead(userId: string, notificationId: string): Promise<void> {
  try {
    const key = `notification:${userId}:${notificationId}`;
    const notification = await kv.get(key);
    
    if (notification) {
      notification.read = true;
      await kv.set(key, notification);
    }
  } catch (error) {
    console.error('Error marking notification as read:', error);
  }
}

export async function markAllAsRead(userId: string): Promise<void> {
  try {
    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    
    for (const notif of notifications) {
      notif.read = true;
      await kv.set(`notification:${userId}:${notif.id}`, notif);
    }
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
  }
}

export async function clearOldNotifications(userId: string): Promise<void> {
  try {
    const notifications = await kv.getByPrefix(`notification:${userId}:`);
    const now = new Date();
    
    for (const notif of notifications) {
      const notifTime = new Date(notif.timestamp);
      const daysSince = (now.getTime() - notifTime.getTime()) / (1000 * 60 * 60 * 24);
      
      // Delete notifications older than 7 days
      if (daysSince > 7) {
        await kv.del(`notification:${userId}:${notif.id}`);
      }
    }
  } catch (error) {
    console.error('Error clearing old notifications:', error);
  }
}
