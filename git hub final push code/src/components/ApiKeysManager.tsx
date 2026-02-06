import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Key, Plus, Eye, EyeOff, Trash2, CheckCircle, XCircle, AlertCircle, RefreshCw, Wifi } from 'lucide-react';
import { testGatewayConnection } from '../utils/gatewayIntegration';

interface ApiKey {
  id: string;
  key_name: string;
  key_value: string;
  api_secret?: string;
  provider: string;
  endpoint_url: string;
  is_active: boolean;
  environment: 'sandbox' | 'production';
  created_at: string;
  last_used?: string;
}

// LocalStorage key
const STORAGE_KEY = 'gpis_api_keys';

export function ApiKeysManager() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingKey, setEditingKey] = useState<ApiKey | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [testingConnection, setTestingConnection] = useState<string | null>(null);
  const [connectionResults, setConnectionResults] = useState<Record<string, { success: boolean; message: string }>>({});
  const [newKey, setNewKey] = useState({
    key_name: '',
    key_value: '',
    api_secret: '',
    provider: 'Razorpay',
    endpoint_url: '',
    environment: 'sandbox' as 'sandbox' | 'production',
  });

  useEffect(() => {
    loadApiKeys();
  }, []);

  const loadApiKeys = () => {
    try {
      setLoading(true);
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setApiKeys(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading API keys:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveToStorage = (keys: ApiKey[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(keys));
      setApiKeys(keys);
    } catch (error) {
      console.error('Error saving API keys:', error);
    }
  };

  const toggleKeyVisibility = (keyId: string) => {
    setVisibleKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(keyId)) {
        newSet.delete(keyId);
      } else {
        newSet.add(keyId);
      }
      return newSet;
    });
  };

  const maskKey = (key: string) => {
    if (key.length <= 8) return '••••••••';
    return `${key.substring(0, 8)}${'•'.repeat(key.length - 8)}`;
  };

  const handleAddKey = async () => {
    if (!newKey.key_name || !newKey.key_value || !newKey.provider) {
      alert('Please fill all fields');
      return;
    }

    try {
      setLoading(true);
      const newApiKey: ApiKey = {
        id: Date.now().toString(),
        ...newKey,
        is_active: true,
        created_at: new Date().toISOString(),
      };

      const updatedKeys = [...apiKeys, newApiKey];
      saveToStorage(updatedKeys);
      
      setShowAddModal(false);
      setNewKey({
        key_name: '',
        key_value: '',
        api_secret: '',
        provider: 'Razorpay',
        endpoint_url: '',
        environment: 'sandbox',
      });
      setSuccessMessage('API key added successfully');
    } catch (err: any) {
      console.error('Error adding API key:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      setLoading(true);
      const updatedKeys = apiKeys.map(key => 
        key.id === id ? { ...key, is_active: !currentStatus } : key
      );
      saveToStorage(updatedKeys);
    } catch (err: any) {
      console.error('Error toggling API key status:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this API key?')) return;
    
    try {
      setLoading(true);
      const updatedKeys = apiKeys.filter(key => key.id !== id);
      saveToStorage(updatedKeys);
      setSuccessMessage('API key deleted successfully');
    } catch (err: any) {
      console.error('Error deleting API key:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async (key: ApiKey) => {
    setTestingConnection(key.id);
    setConnectionResults(prev => ({ ...prev, [key.id]: { success: false, message: 'Testing...' } }));

    try {
      const result = await testGatewayConnection(key);
      setConnectionResults(prev => ({ ...prev, [key.id]: result }));
      
      // Auto-hide success message after 5 seconds
      if (result.success) {
        setTimeout(() => {
          setConnectionResults(prev => {
            const newResults = { ...prev };
            delete newResults[key.id];
            return newResults;
          });
        }, 5000);
      }
    } catch (error: any) {
      setConnectionResults(prev => ({ 
        ...prev, 
        [key.id]: { 
          success: false, 
          message: error.message || 'Connection test failed' 
        } 
      }));
    } finally {
      setTestingConnection(null);
    }
  };

  const providers = ['Razorpay', 'Stripe', 'Paytm', 'PhonePe', 'Cashfree', 'Instamojo', 'NPCI', 'Other'];

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">API Keys Management</h1>
              <p className="text-lg text-slate-400">Manage your payment gateway API keys and credentials</p>
            </div>
            <motion.button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-600 rounded-lg text-white flex items-center gap-2 hover:shadow-lg hover:shadow-orange-500/30 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              Add API Key
            </motion.button>
          </div>
        </motion.div>

        {/* API Keys List */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
              <p className="text-slate-400 mt-4">Loading API keys...</p>
            </div>
          ) : apiKeys.length === 0 ? (
            <div className="text-center py-12">
              <Key className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 mb-4">No API keys configured yet</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="text-orange-400 hover:text-orange-300"
              >
                Add your first API key
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {apiKeys.map((key, index) => (
                <motion.div
                  key={key.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-6 hover:border-orange-500/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white">{key.key_name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          key.is_active
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}>
                          {key.is_active ? 'Active' : 'Inactive'}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          key.environment === 'production'
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        }`}>
                          {key.environment}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mb-3">Provider: {key.provider}</p>
                      
                      <div className="flex items-center gap-3 bg-slate-950/50 rounded-lg p-3 font-mono text-sm">
                        <Key className="w-4 h-4 text-slate-500 flex-shrink-0" />
                        <span className="text-slate-300 flex-1">
                          {visibleKeys.has(key.id) ? key.key_value : maskKey(key.key_value)}
                        </span>
                        <button
                          onClick={() => toggleKeyVisibility(key.id)}
                          className="text-slate-500 hover:text-slate-300 transition-colors"
                        >
                          {visibleKeys.has(key.id) ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                        <span>Added: {new Date(key.created_at).toLocaleDateString()}</span>
                        {key.last_used && (
                          <span>Last used: {new Date(key.last_used).toLocaleDateString()}</span>
                        )}
                      </div>

                      {/* Connection Test Result */}
                      {connectionResults[key.id] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className={`mt-3 p-3 rounded-lg border text-sm ${
                            connectionResults[key.id].success
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : 'bg-red-500/10 border-red-500/30 text-red-400'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {connectionResults[key.id].success ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )}
                            <span>{connectionResults[key.id].message}</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <motion.button
                        onClick={() => handleTestConnection(key)}
                        disabled={testingConnection === key.id || !key.endpoint_url}
                        className={`p-2 rounded-lg transition-all ${
                          !key.endpoint_url
                            ? 'bg-slate-700/30 text-slate-500 cursor-not-allowed'
                            : 'bg-blue-500/10 text-blue-400 hover:bg-blue-500/20'
                        }`}
                        whileHover={key.endpoint_url ? { scale: 1.1 } : {}}
                        whileTap={key.endpoint_url ? { scale: 0.9 } : {}}
                        title={key.endpoint_url ? 'Test Connection' : 'No endpoint configured'}
                      >
                        {testingConnection === key.id ? (
                          <RefreshCw className="w-5 h-5 animate-spin" />
                        ) : (
                          <Wifi className="w-5 h-5" />
                        )}
                      </motion.button>

                      <motion.button
                        onClick={() => handleToggleActive(key.id, key.is_active)}
                        className={`p-2 rounded-lg transition-all ${
                          key.is_active
                            ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                            : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title={key.is_active ? 'Deactivate' : 'Activate'}
                      >
                        {key.is_active ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                      </motion.button>
                      
                      <motion.button
                        onClick={() => handleDelete(key.id)}
                        className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Troubleshooting Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-amber-500/10 border border-amber-500/30 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-3">🔧 Troubleshooting 401 Unauthorized Error</h3>
              <div className="text-sm text-slate-300 space-y-3">
                <div>
                  <p className="font-semibold text-amber-400 mb-1">For Razorpay:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>You MUST provide both <strong>API Key</strong> and <strong>API Secret</strong></li>
                    <li>Get them from: <a href="https://dashboard.razorpay.com/app/keys" target="_blank" className="text-amber-400 underline">Razorpay Dashboard → API Keys</a></li>
                    <li>Key format: <code className="bg-slate-800 px-2 py-0.5 rounded">rzp_test_XXXX</code> or <code className="bg-slate-800 px-2 py-0.5 rounded">rzp_live_XXXX</code></li>
                    <li>Endpoint: <code className="bg-slate-800 px-2 py-0.5 rounded">https://api.razorpay.com/v1/payments</code></li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-blue-400 mb-1">For Stripe:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Get from: <a href="https://dashboard.stripe.com/test/apikeys" target="_blank" className="text-blue-400 underline">Stripe Dashboard → Developers → API Keys</a></li>
                    <li>Use <strong>Secret key</strong> (starts with sk_test_) - NOT Publishable key!</li>
                    <li>Test endpoint: <code className="bg-slate-800 px-2 py-0.5 rounded">https://api.stripe.com/v1/balance</code></li>
                    <li>Transactions: <code className="bg-slate-800 px-2 py-0.5 rounded">https://api.stripe.com/v1/charges</code></li>
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-pink-400 mb-1">For Paytm:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Get MID and Merchant Key from Paytm Dashboard</li>
                    <li>Endpoint: <code className="bg-slate-800 px-2 py-0.5 rounded">https://securegw.paytm.in/v3/order/list</code></li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-amber-500/30">
                  <p className="text-xs text-amber-300">
                    💡 <strong>Pro Tip:</strong> Use the <Wifi className="w-3 h-3 inline" /> Test Connection button to verify your credentials before using them in Lifecycle Tracker!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-2">Security Best Practices</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• Never share your API keys publicly or commit them to version control</li>
                <li>• Use sandbox keys for testing and production keys only in live environment</li>
                <li>• Rotate your keys regularly for enhanced security</li>
                <li>• Deactivate unused keys to minimize security risks</li>
                <li>• Monitor the "last used" timestamp to detect unusual activity</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Demo Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 bg-orange-500/10 border border-orange-500/30 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-2">Demo Mode</h3>
              <p className="text-sm text-slate-300 mb-2">
                Currently using localStorage for demo. Data persists in your browser and supports full CRUD operations.
              </p>
              <p className="text-xs text-slate-400">
                For production: Set up Supabase database using <code className="bg-slate-800 px-2 py-0.5 rounded">/supabase/migrations/001_initial_schema.sql</code>
              </p>
            </div>
          </div>
        </motion.div>

        {/* How to Get API Keys */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-purple-500/10 border border-purple-500/30 rounded-xl p-6"
        >
          <div className="flex items-start gap-3">
            <Key className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white mb-3">How to Get Your API Keys</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div>
                  <span className="font-semibold text-purple-400">Razorpay:</span>
                  <p className="mt-1">Dashboard → Settings → API Keys → Generate Test/Live Key</p>
                  <a href="https://dashboard.razorpay.com/app/keys" target="_blank" rel="noopener noreferrer" className="text-xs text-purple-400 hover:text-purple-300 underline">
                    → Open Razorpay Dashboard
                  </a>
                </div>
                <div>
                  <span className="font-semibold text-blue-400">Stripe:</span>
                  <p className="mt-1">Dashboard → Developers → API Keys (Test mode ON)</p>
                  <p className="mt-1 text-xs text-yellow-400">⚠️ Use <strong>Secret key</strong> (sk_test_...), NOT Publishable key!</p>
                  <a href="https://dashboard.stripe.com/test/apikeys" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 underline">
                    → Open Stripe Dashboard
                  </a>
                </div>
                <div>
                  <span className="font-semibold text-pink-400">Paytm:</span>
                  <p className="mt-1">Merchant Dashboard → Developers → API Details → API Keys</p>
                  <a href="https://dashboard.paytm.com/next/apikeys" target="_blank" rel="noopener noreferrer" className="text-xs text-pink-400 hover:text-pink-300 underline">
                    → Open Paytm Dashboard
                  </a>
                </div>
                <div>
                  <span className="font-semibold text-orange-400">PhonePe:</span>
                  <p className="mt-1">Business Console → API Credentials → Generate Key</p>
                  <a href="https://business.phonepe.com/" target="_blank" rel="noopener noreferrer" className="text-xs text-orange-400 hover:text-orange-300 underline">
                    → Open PhonePe Business
                  </a>
                </div>
                <div className="pt-2 border-t border-slate-700">
                  <p className="text-xs text-amber-300">
                    💡 <strong>Tip:</strong> Once you add an API key with an endpoint URL, the Lifecycle Tracker will automatically fetch live transaction data!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Add API Key Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="min-h-screen flex items-start justify-center p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-md w-full my-8"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Add New API Key</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Key Name
                  </label>
                  <input
                    type="text"
                    value={newKey.key_name}
                    onChange={(e) => setNewKey({ ...newKey, key_name: e.target.value })}
                    placeholder="e.g., Razorpay Production Key"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Provider
                  </label>
                  <select
                    value={newKey.provider}
                    onChange={(e) => setNewKey({ ...newKey, provider: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all"
                  >
                    {providers.map(provider => (
                      <option key={provider} value={provider}>{provider}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Environment
                  </label>
                  <select
                    value={newKey.environment}
                    onChange={(e) => setNewKey({ ...newKey, environment: e.target.value as 'sandbox' | 'production' })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-all"
                  >
                    <option value="sandbox">Sandbox</option>
                    <option value="production">Production</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    API Key Value
                  </label>
                  <input
                    type="password"
                    value={newKey.key_value}
                    onChange={(e) => setNewKey({ ...newKey, key_value: e.target.value })}
                    placeholder="Enter your API key"
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    API Secret {newKey.provider === 'Stripe' && <span className="text-slate-500">(Optional - leave empty for Stripe)</span>}
                  </label>
                  <input
                    type="password"
                    value={newKey.api_secret}
                    onChange={(e) => setNewKey({ ...newKey, api_secret: e.target.value })}
                    placeholder={newKey.provider === 'Stripe' ? 'Not needed for Stripe' : 'Enter your API secret'}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-all"
                    disabled={newKey.provider === 'Stripe'}
                  />
                  {newKey.provider === 'Stripe' && (
                    <p className="mt-2 text-xs text-blue-400">
                      ℹ️ For Stripe, only use the Secret Key (starts with sk_test_) in "API Key Value" field above
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Endpoint URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={newKey.endpoint_url}
                    onChange={(e) => setNewKey({ ...newKey, endpoint_url: e.target.value })}
                    placeholder={
                      newKey.provider === 'Razorpay' ? 'https://api.razorpay.com/v1/payments' :
                      newKey.provider === 'Stripe' ? 'https://api.stripe.com/v1/balance' :
                      newKey.provider === 'Paytm' ? 'https://securegw.paytm.in/v3/order/list' :
                      newKey.provider === 'PhonePe' ? 'https://api.phonepe.com/apis/hermes/pg/v1/status' :
                      'https://your-gateway-api.com/transactions'
                    }
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-all"
                  />
                  <p className="mt-2 text-xs text-slate-400">
                    {newKey.provider === 'Razorpay' && '💡 Example: https://api.razorpay.com/v1/payments'}
                    {newKey.provider === 'Stripe' && '💡 For testing: https://api.stripe.com/v1/balance (or /v1/charges for transactions)'}
                    {newKey.provider === 'Paytm' && '💡 Example: https://securegw.paytm.in/v3/order/list'}
                    {newKey.provider === 'PhonePe' && '💡 Example: https://api.phonepe.com/apis/hermes/pg/v1/status'}
                    {newKey.provider === 'Cashfree' && '💡 Example: https://api.cashfree.com/pg/orders'}
                    {!['Razorpay', 'Stripe', 'Paytm', 'PhonePe', 'Cashfree'].includes(newKey.provider) && '💡 Enter the API endpoint to fetch transactions'}
                  </p>
                  <p className="mt-1 text-xs text-amber-400">
                    Leave empty to use demo data for testing
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleAddKey}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-600 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-orange-500/30 transition-all"
                >
                  Add Key
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-6 py-3 bg-slate-700 rounded-lg text-white font-medium hover:bg-slate-600 transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}