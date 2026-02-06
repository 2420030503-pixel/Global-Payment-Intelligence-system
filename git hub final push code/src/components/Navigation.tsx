import { Home, GitBranch, Activity, AlertTriangle, BarChart3, User, Bell, Settings, Key } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onProfileClick: () => void;
  user: { email: string } | null;
}

interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'settlement' | 'risk' | 'system' | 'gateway' | 'dispute';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  read: boolean;
  timestamp: string;
  relatedId?: string;
}

export function Navigation({ activeTab, setActiveTab, onProfileClick, user }: NavigationProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'lifecycle', label: 'Lifecycle Tracker', icon: GitBranch },
    { id: 'monitoring', label: 'Live Monitoring', icon: Activity },
    { id: 'prediction', label: 'Risk Prediction', icon: AlertTriangle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  // Fetch notifications when user is available
  useEffect(() => {
    if (user?.email) {
      loadNotifications();
      // Refresh notifications every 30 seconds
      const interval = setInterval(loadNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user?.email) return;
    
    try {
      setLoading(true);
      
      // First check if we have Supabase configured
      if (!projectId || projectId === 'your-project-id') {
        // Use mock notifications if Supabase is not configured
        generateMockNotifications();
        return;
      }
      
      // First, try to get existing notifications
      const getResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-6dfbceff/notifications/${encodeURIComponent(user.email)}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (getResponse.ok) {
        const result = await getResponse.json();
        if (result.data && result.data.length > 0) {
          setNotifications(result.data);
        } else {
          // No notifications yet, generate them
          await generateNotifications();
        }
      } else {
        // Generate notifications if fetch fails
        await generateNotifications();
      }
    } catch (error) {
      console.log('Using mock notifications (Supabase not configured)');
      // Use mock notifications as fallback
      generateMockNotifications();
    } finally {
      setLoading(false);
    }
  };

  const generateMockNotifications = () => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        userId: user?.email || '',
        type: 'risk',
        title: 'High-Risk Transaction Detected',
        message: 'Transaction TXN-45623 flagged for unusual activity pattern',
        severity: 'critical',
        read: false,
        timestamp: new Date(Date.now() - 300000).toISOString(),
        relatedId: 'TXN-45623'
      },
      {
        id: '2',
        userId: user?.email || '',
        type: 'transaction',
        title: 'Payment Failed',
        message: 'Transaction TXN-45622 failed due to insufficient funds',
        severity: 'warning',
        read: false,
        timestamp: new Date(Date.now() - 600000).toISOString(),
        relatedId: 'TXN-45622'
      },
      {
        id: '3',
        userId: user?.email || '',
        type: 'settlement',
        title: 'Settlement Completed',
        message: '₹45,230 settled to your account successfully',
        severity: 'info',
        read: true,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: '4',
        userId: user?.email || '',
        type: 'gateway',
        title: 'Gateway Response Delay',
        message: 'Razorpay API response time increased by 200ms',
        severity: 'warning',
        read: false,
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: '5',
        userId: user?.email || '',
        type: 'dispute',
        title: 'New Dispute Filed',
        message: 'Customer dispute opened for transaction TXN-45610',
        severity: 'critical',
        read: true,
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        relatedId: 'TXN-45610'
      }
    ];
    setNotifications(mockNotifications);
  };

  const generateNotifications = async () => {
    if (!user?.email) return;

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-6dfbceff/notifications/generate`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ userId: user.email }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        setNotifications(result.data || []);
      } else {
        // Fallback to mock notifications
        generateMockNotifications();
      }
    } catch (error) {
      console.log('Using mock notifications (API unavailable)');
      generateMockNotifications();
    }
  };

  const markAsRead = async (notificationId: string) => {
    if (!user?.email) return;

    // Update local state immediately for better UX
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );

    // Try to update in Supabase if available
    if (!projectId || projectId === 'your-project-id') {
      return; // Skip API call if Supabase not configured
    }

    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-6dfbceff/notifications/${encodeURIComponent(user.email)}/${notificationId}/read`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );
    } catch (error) {
      // Silently fail - local state already updated
      console.log('Could not sync notification status to server');
    }
  };

  const markAllAsRead = async () => {
    if (!user?.email) return;

    // Update local state immediately for better UX
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));

    // Try to update in Supabase if available
    if (!projectId || projectId === 'your-project-id') {
      return; // Skip API call if Supabase not configured
    }

    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-6dfbceff/notifications/${encodeURIComponent(user.email)}/read-all`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );
    } catch (error) {
      // Silently fail - local state already updated
      console.log('Could not sync notification status to server');
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - time.getTime()) / 60000);

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400';
      case 'warning': return 'text-orange-400';
      default: return 'text-slate-300';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Activity className="w-6 h-6 text-white" />
            </motion.div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                GPIS India
              </h1>
              <p className="text-xs text-slate-400">Global Payment Intelligence</p>
            </div>
          </div>

          <div className="flex gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-orange-400 border border-orange-500/30'
                      : 'text-slate-400 hover:text-orange-300 hover:bg-slate-800/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <motion.button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-10 h-10 bg-slate-800/50 border border-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-800 transition-all relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell className="w-5 h-5 text-slate-400" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full" />
                )}
              </motion.button>

              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-12 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-700">
                    <h3 className="font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {loading ? (
                      <div className="p-8 text-center text-slate-400">
                        <div className="animate-spin w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full mx-auto"></div>
                        <p className="mt-2 text-sm">Loading notifications...</p>
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-400">
                        <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notifications yet</p>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 border-b border-slate-700/50 hover:bg-slate-700/30 cursor-pointer transition-colors ${
                            !notif.read ? 'bg-orange-500/5' : ''
                          }`}
                          onClick={() => markAsRead(notif.id)}
                        >
                          <div className="flex items-start gap-3">
                            {!notif.read && (
                              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-medium mb-1 ${getSeverityColor(notif.severity)}`}>
                                {notif.title}
                              </p>
                              <p className="text-sm text-slate-300">{notif.message}</p>
                              <span className="text-xs text-slate-500 mt-1 block">{formatTime(notif.timestamp)}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-3 border-t border-slate-700 flex gap-2">
                    <button 
                      className="text-sm text-orange-400 hover:text-orange-300 flex-1 text-center"
                      onClick={markAllAsRead}
                    >
                      Mark All Read
                    </button>
                    <button 
                      className="text-sm text-slate-400 hover:text-slate-300 flex-1 text-center"
                      onClick={loadNotifications}
                    >
                      Refresh
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* API Keys */}
            <motion.button
              onClick={() => setActiveTab('apikeys')}
              className={`w-10 h-10 border rounded-lg flex items-center justify-center transition-all ${
                activeTab === 'apikeys'
                  ? 'bg-orange-500/20 border-orange-500/50 text-orange-400'
                  : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="API Keys"
            >
              <Key className="w-5 h-5" />
            </motion.button>

            {/* Settings */}
            <motion.button
              className="w-10 h-10 bg-slate-800/50 border border-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-800 transition-all"
              whileHover={{ scale: 1.05, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings className="w-5 h-5 text-slate-400" />
            </motion.button>

            {/* Profile */}
            <motion.button
              onClick={onProfileClick}
              className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-lg flex items-center justify-center hover:from-orange-600 hover:to-pink-700 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Profile"
            >
              <User className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  );
}