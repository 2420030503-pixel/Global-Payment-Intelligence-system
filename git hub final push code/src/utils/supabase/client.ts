import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

// Create Supabase client singleton
let supabaseClient: ReturnType<typeof createSupabaseClient> | null = null;

export function createClient() {
  if (!supabaseClient) {
    const supabaseUrl = `https://${projectId}.supabase.co`;
    supabaseClient = createSupabaseClient(supabaseUrl, publicAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return supabaseClient;
}

// API helper functions
export const api = {
  // Transactions
  async getTransactions() {
    const client = createClient();
    const { data, error } = await client
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);
    
    if (error) throw error;
    return data;
  },

  async getTransaction(transactionId: string) {
    const client = createClient();
    const { data, error } = await client
      .from('transactions')
      .select(`
        *,
        payment_stages(*)
      `)
      .eq('transaction_id', transactionId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async createTransaction(transaction: any) {
    const client = createClient();
    const { data, error } = await client
      .from('transactions')
      .insert(transaction)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Alerts
  async getAlerts(includeRead = false) {
    const client = createClient();
    let query = client
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!includeRead) {
      query = query.eq('is_read', false);
    }
    
    const { data, error } = await query.limit(50);
    if (error) throw error;
    return data;
  },

  async markAlertAsRead(alertId: string) {
    const client = createClient();
    const { data, error } = await client
      .from('alerts')
      .update({ is_read: true })
      .eq('id', alertId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Merchant Risk Scores
  async getMerchantRiskScores() {
    const client = createClient();
    const { data, error } = await client
      .from('merchant_risk_scores')
      .select('*')
      .order('risk_score', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Gateway Performance
  async getGatewayPerformance() {
    const client = createClient();
    const { data, error } = await client
      .from('gateway_performance')
      .select('*')
      .order('success_rate', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Root Causes
  async getFailureRootCauses() {
    const client = createClient();
    const { data, error } = await client
      .from('failure_root_causes')
      .select('*')
      .order('total_count', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // API Keys
  async getApiKeys() {
    const client = createClient();
    const { data, error } = await client
      .from('api_keys')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async createApiKey(apiKey: any) {
    const client = createClient();
    const { data, error } = await client
      .from('api_keys')
      .insert(apiKey)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateApiKey(id: string, updates: any) {
    const client = createClient();
    const { data, error } = await client
      .from('api_keys')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async deleteApiKey(id: string) {
    const client = createClient();
    const { error } = await client
      .from('api_keys')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  // User Activity
  async getUserActivity(userEmail: string, limit = 10) {
    const client = createClient();
    const { data, error } = await client
      .from('user_activity_log')
      .select('*')
      .eq('user_email', userEmail)
      .order('created_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  async logActivity(activity: any) {
    const client = createClient();
    const { data, error } = await client
      .from('user_activity_log')
      .insert(activity)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Analytics
  async getTransactionSummary(days = 7) {
    const client = createClient();
    const { data, error } = await client
      .from('transaction_summary')
      .select('*')
      .limit(days);
    
    if (error) throw error;
    return data;
  },
};
