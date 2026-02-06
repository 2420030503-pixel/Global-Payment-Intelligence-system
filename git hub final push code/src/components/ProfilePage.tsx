import { motion } from 'motion/react';
import { X, User, Mail, Phone, Building2, MapPin, Calendar, Shield, Bell, Key, Download, LogOut } from 'lucide-react';

interface ProfilePageProps {
  onClose: () => void;
  onLogout: () => void;
  user: {
    email: string;
    name?: string;
    company?: string;
    phone?: string;
  } | null;
}

export function ProfilePage({ onClose, onLogout, user }: ProfilePageProps) {
  const userInfo = {
    name: user?.name || 'User',
    role: 'System Administrator',
    email: user?.email || 'user@gpis.in',
    phone: user?.phone || 'Not provided',
    company: user?.company || 'Not provided',
    location: 'Mumbai, Maharashtra',
    joinDate: 'January 15, 2023',
    department: 'Payment Operations',
  };

  const stats = [
    { label: 'Transactions Reviewed', value: '12,456', icon: Shield },
    { label: 'Alerts Resolved', value: '892', icon: Bell },
    { label: 'Reports Generated', value: '234', icon: Download },
    { label: 'Active Sessions', value: '3', icon: Key },
  ];

  const recentActivity = [
    { action: 'Reviewed high-risk transaction TXN-2024-891248', time: '2 hours ago' },
    { action: 'Generated monthly reconciliation report', time: '5 hours ago' },
    { action: 'Updated gateway configuration for Razorpay', time: '1 day ago' },
    { action: 'Approved new merchant onboarding', time: '2 days ago' },
    { action: 'Modified fraud detection rules', time: '3 days ago' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen px-6 py-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Profile</h1>
            <p className="text-lg text-slate-400">Manage your account settings and preferences</p>
          </div>
          <motion.button
            onClick={onClose}
            className="w-10 h-10 bg-slate-800/50 border border-slate-700 rounded-lg flex items-center justify-center hover:bg-slate-800 transition-all"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-5 h-5 text-slate-400" />
          </motion.button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-1 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6"
          >
            <div className="text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">{userInfo.name}</h2>
              <p className="text-slate-400 mb-4">{userInfo.role}</p>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-600 rounded-lg text-white text-sm font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all">
                  Edit Profile
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-xs text-slate-500">Email</div>
                  <div className="text-sm">{userInfo.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-xs text-slate-500">Phone</div>
                  <div className="text-sm">{userInfo.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Building2 className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-xs text-slate-500">Company</div>
                  <div className="text-sm">{userInfo.company}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="text-sm">{userInfo.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Calendar className="w-5 h-5 text-slate-500" />
                <div>
                  <div className="text-xs text-slate-500">Member Since</div>
                  <div className="text-sm">{userInfo.joinDate}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <button 
                onClick={onLogout}
                className="w-full px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-medium hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.div>

          {/* Stats & Activity */}
          <div className="col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6"
                  >
                    <Icon className="w-8 h-8 text-orange-400 mb-3" />
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 pb-4 border-b border-slate-700/50 last:border-0"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm mb-1">{activity.action}</p>
                      <span className="text-xs text-slate-500">{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Settings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6"
            >
              <h3 className="text-xl font-bold text-white mb-6">Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Email Notifications</div>
                    <div className="text-sm text-slate-400">Receive alerts via email</div>
                  </div>
                  <button className="w-12 h-6 bg-orange-500 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Two-Factor Authentication</div>
                    <div className="text-sm text-slate-400">Enhanced security for your account</div>
                  </div>
                  <button className="w-12 h-6 bg-orange-500 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Auto Reconciliation</div>
                    <div className="text-sm text-slate-400">Automatically match transactions</div>
                  </div>
                  <button className="w-12 h-6 bg-slate-600 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}