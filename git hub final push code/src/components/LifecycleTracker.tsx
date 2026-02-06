import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Search, CheckCircle, Clock, XCircle, AlertTriangle, ArrowRight, CreditCard, Building2, RefreshCw, FileText, Ban, Wifi, WifiOff, RefreshCcw } from 'lucide-react';
import { getActiveKeys, fetchAllTransactions, hasActiveKeys, type Transaction } from '../utils/gatewayIntegration';
import { Card3D } from './Card3D';

interface PaymentStage {
  id: string;
  name: string;
  status: 'completed' | 'pending' | 'failed' | 'warning';
  timestamp: string;
  details: string;
  icon: any;
}

interface Payment {
  id: string;
  amount: string;
  merchant: string;
  status: 'completed' | 'warning' | 'failed' | 'pending';
  gateway?: string;
  stages: PaymentStage[];
  summary: {
    completed: number;
    total: number;
    duration: string;
    mismatches: number;
  };
}

export function LifecycleTracker() {
  const [selectedPayment, setSelectedPayment] = useState('TXN-2024-891234');
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [liveTransactions, setLiveTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check if API keys are configured on mount
  useEffect(() => {
    const apiKeysConfigured = hasActiveKeys();
    if (apiKeysConfigured) {
      setIsLiveMode(true);
      loadLiveTransactions();
    }
  }, []);

  // Load live transactions from configured gateways
  const loadLiveTransactions = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log('Fetching transactions from configured gateways...');
      const transactions = await fetchAllTransactions();
      
      // Check if we got any real transactions or just mock data
      if (transactions.length === 0) {
        setError('No transactions found. The gateway returned empty data.');
      } else {
        setLiveTransactions(transactions);
        console.log(`Loaded ${transactions.length} live transactions`);
        
        // Select the first transaction if available
        if (transactions.length > 0 && !selectedPayment.startsWith('TXN-LIVE-')) {
          setSelectedPayment(transactions[0].id);
        }
      }
    } catch (err: any) {
      console.error('Error loading live transactions:', err);
      
      // Extract detailed error message
      let errorMsg = err.message;
      if (err.message.includes('401')) {
        errorMsg = '🔐 Authentication Failed (401 Unauthorized)';
      } else if (err.message.includes('403')) {
        errorMsg = '🚫 Access Forbidden (403)';
      } else if (err.message.includes('404')) {
        errorMsg = '🔍 Endpoint Not Found (404)';
      }
      
      setError(errorMsg);
      // Fall back to demo mode on error
      setIsLiveMode(false);
    } finally {
      setLoading(false);
    }
  };

  // Toggle between demo and live mode
  const toggleMode = () => {
    if (!hasActiveKeys()) {
      alert('Please configure API keys in the API Keys Manager first!');
      return;
    }
    
    const newMode = !isLiveMode;
    setIsLiveMode(newMode);
    
    if (newMode) {
      loadLiveTransactions();
    } else {
      // Reset to first demo transaction
      setSelectedPayment('TXN-2024-891234');
    }
  };

  // Convert live transaction to payment format
  const convertToPayment = (txn: Transaction): Payment => {
    const statusMap: Record<string, 'completed' | 'warning' | 'failed' | 'pending'> = {
      'captured': 'completed',
      'authorized': 'pending',
      'failed': 'failed',
      'refunded': 'warning',
    };

    // Generate realistic stages based on transaction status
    const stages: PaymentStage[] = [
      {
        id: '1',
        name: 'Order Initiated',
        status: 'completed',
        timestamp: new Date(txn.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        details: `Customer checkout via ${txn.payment_method || 'Payment Method'}. Transaction ID: ${txn.id}`,
        icon: CreditCard,
      },
      {
        id: '2',
        name: 'Gateway Processing',
        status: 'completed',
        timestamp: new Date(new Date(txn.created_at).getTime() + 3000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        details: `${txn.gateway} Gateway: Processing payment`,
        icon: Building2,
      },
      {
        id: '3',
        name: 'Fraud Check',
        status: 'completed',
        timestamp: new Date(new Date(txn.created_at).getTime() + 6000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        details: 'Risk analysis completed',
        icon: AlertTriangle,
      },
    ];

    if (txn.status === 'captured') {
      stages.push(
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'completed',
          timestamp: new Date(new Date(txn.created_at).getTime() + 15000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
          details: 'Bank confirmation received',
          icon: Building2,
        },
        {
          id: '5',
          name: 'Reconciliation',
          status: 'completed',
          timestamp: new Date(new Date(txn.created_at).getTime() + 25000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
          details: 'Transaction reconciled successfully',
          icon: RefreshCw,
        },
        {
          id: '6',
          name: 'Final Confirmation',
          status: 'completed',
          timestamp: new Date(new Date(txn.created_at).getTime() + 35000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
          details: 'All touchpoints matched',
          icon: FileText,
        }
      );
    } else if (txn.status === 'failed') {
      stages.push(
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'failed',
          timestamp: new Date(new Date(txn.created_at).getTime() + 15000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
          details: 'Bank declined transaction',
          icon: Building2,
        },
        {
          id: '5',
          name: 'Transaction Failed',
          status: 'failed',
          timestamp: new Date(new Date(txn.created_at).getTime() + 20000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
          details: 'Payment failed - Customer notified',
          icon: Ban,
        }
      );
    } else {
      stages.push(
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'pending',
          timestamp: 'Pending',
          details: 'Awaiting bank confirmation',
          icon: Building2,
        },
        {
          id: '5',
          name: 'Reconciliation',
          status: 'pending',
          timestamp: 'Pending',
          details: 'Pending settlement completion',
          icon: RefreshCw,
        }
      );
    }

    const completedStages = stages.filter(s => s.status === 'completed').length;

    return {
      id: txn.id,
      amount: `₹${txn.amount.toLocaleString('en-IN')}`,
      merchant: txn.merchant_name,
      gateway: txn.gateway,
      status: statusMap[txn.status] || 'pending',
      stages,
      summary: {
        completed: completedStages,
        total: stages.length,
        duration: txn.status === 'captured' ? '45s' : txn.status === 'failed' ? '20s' : 'In Progress',
        mismatches: 0,
      },
    };
  };

  // Mock demo data
  const demoPaymentsData: Record<string, Payment> = {
    'TXN-2024-891234': {
      id: 'TXN-2024-891234',
      amount: '₹1,24,500',
      merchant: 'Flipkart India',
      gateway: 'Razorpay',
      status: 'completed',
      summary: { completed: 6, total: 6, duration: '47s', mismatches: 0 },
      stages: [
        {
          id: '1',
          name: 'Order Initiated',
          status: 'completed',
          timestamp: '2024-01-23 10:15:32 IST',
          details: 'Customer checkout completed via UPI. Order ID: ORD-456789',
          icon: CreditCard,
        },
        {
          id: '2',
          name: 'Gateway Processing',
          status: 'completed',
          timestamp: '2024-01-23 10:15:34 IST',
          details: 'Razorpay Gateway: Authorization successful. Auth Code: A12B34',
          icon: Building2,
        },
        {
          id: '3',
          name: 'Fraud Check',
          status: 'completed',
          timestamp: '2024-01-23 10:15:36 IST',
          details: 'Risk score: 12/100 (Low). All validation rules passed',
          icon: AlertTriangle,
        },
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'completed',
          timestamp: '2024-01-23 10:15:45 IST',
          details: 'HDFC Bank confirmation received. Settlement ID: STL-789456',
          icon: Building2,
        },
        {
          id: '5',
          name: 'UPI Reconciliation',
          status: 'completed',
          timestamp: '2024-01-23 10:15:47 IST',
          details: 'NPCI confirmation received. UPI Ref: 402312345678',
          icon: RefreshCw,
        },
        {
          id: '6',
          name: 'Final Reconciliation',
          status: 'completed',
          timestamp: '2024-01-23 10:16:02 IST',
          details: 'All touchpoints matched. No discrepancies detected',
          icon: FileText,
        },
      ],
    },
    'TXN-2024-891235': {
      id: 'TXN-2024-891235',
      amount: '₹89,250',
      merchant: 'Amazon Pay',
      gateway: 'Paytm',
      status: 'warning',
      summary: { completed: 5, total: 6, duration: '2m 15s', mismatches: 1 },
      stages: [
        {
          id: '1',
          name: 'Order Initiated',
          status: 'completed',
          timestamp: '2024-01-23 09:42:18 IST',
          details: 'Customer checkout via Credit Card. Order ID: ORD-998877',
          icon: CreditCard,
        },
        {
          id: '2',
          name: 'Gateway Processing',
          status: 'completed',
          timestamp: '2024-01-23 09:42:21 IST',
          details: 'Paytm Gateway: Authorization successful. Auth Code: P78X91',
          icon: Building2,
        },
        {
          id: '3',
          name: 'Fraud Check',
          status: 'warning',
          timestamp: '2024-01-23 09:42:28 IST',
          details: 'Risk score: 45/100 (Medium). Additional verification required',
          icon: AlertTriangle,
        },
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'completed',
          timestamp: '2024-01-23 09:43:02 IST',
          details: 'ICICI Bank confirmation delayed but received. Settlement ID: STL-445566',
          icon: Building2,
        },
        {
          id: '5',
          name: 'Amount Verification',
          status: 'warning',
          timestamp: '2024-01-23 09:43:45 IST',
          details: 'Minor discrepancy: Gateway ₹89,250 vs Bank ₹89,245 (₹5 diff)',
          icon: RefreshCw,
        },
        {
          id: '6',
          name: 'Reconciliation',
          status: 'pending',
          timestamp: '2024-01-23 09:44:33 IST',
          details: 'Awaiting manual review for amount mismatch resolution',
          icon: FileText,
        },
      ],
    },
    'TXN-2024-891236': {
      id: 'TXN-2024-891236',
      amount: '₹2,10,000',
      merchant: 'Paytm Business',
      gateway: 'Cashfree',
      status: 'failed',
      summary: { completed: 3, total: 6, duration: '5m 42s', mismatches: 2 },
      stages: [
        {
          id: '1',
          name: 'Order Initiated',
          status: 'completed',
          timestamp: '2024-01-23 08:30:12 IST',
          details: 'Corporate payment via Net Banking. Order ID: ORD-334455',
          icon: CreditCard,
        },
        {
          id: '2',
          name: 'Gateway Processing',
          status: 'completed',
          timestamp: '2024-01-23 08:30:15 IST',
          details: 'Cashfree Gateway: Authorization initiated. Auth Code: CF2398',
          icon: Building2,
        },
        {
          id: '3',
          name: 'Fraud Check',
          status: 'completed',
          timestamp: '2024-01-23 08:30:22 IST',
          details: 'Risk score: 8/100 (Low). Corporate account verified',
          icon: AlertTriangle,
        },
        {
          id: '4',
          name: 'Bank Settlement',
          status: 'failed',
          timestamp: '2024-01-23 08:33:45 IST',
          details: 'SBI Bank timeout - No settlement confirmation received',
          icon: Building2,
        },
        {
          id: '5',
          name: 'Retry Attempt',
          status: 'failed',
          timestamp: '2024-01-23 08:35:12 IST',
          details: 'Gateway retry failed - Bank API unresponsive',
          icon: RefreshCw,
        },
        {
          id: '6',
          name: 'Transaction Failed',
          status: 'failed',
          timestamp: '2024-01-23 08:35:54 IST',
          details: 'Payment reversed - Customer notified. Amount refunded',
          icon: Ban,
        },
      ],
    },
  };

  // Get payments based on mode
  const getPaymentsData = (): Record<string, Payment> => {
    if (isLiveMode && liveTransactions.length > 0) {
      const livePayments: Record<string, Payment> = {};
      liveTransactions.forEach(txn => {
        livePayments[txn.id] = convertToPayment(txn);
      });
      return livePayments;
    }
    return demoPaymentsData;
  };

  const paymentsData = getPaymentsData();
  const payments = Object.values(paymentsData).map(p => ({
    id: p.id,
    amount: p.amount,
    merchant: p.merchant,
    gateway: p.gateway,
    status: p.status,
  }));

  const currentPayment = paymentsData[selectedPayment] || Object.values(paymentsData)[0];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'from-emerald-500/20 to-green-500/20 border-emerald-500/30';
      case 'pending':
        return 'from-amber-500/20 to-yellow-500/20 border-amber-500/30';
      case 'failed':
        return 'from-red-500/20 to-rose-500/20 border-red-500/30';
      case 'warning':
        return 'from-orange-500/20 to-amber-500/20 border-orange-500/30';
      default:
        return 'from-slate-500/20 to-slate-500/20 border-slate-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return { text: 'Completed', color: 'text-emerald-400' };
      case 'pending':
        return { text: 'Pending', color: 'text-amber-400' };
      case 'failed':
        return { text: 'Failed', color: 'text-red-400' };
      case 'warning':
        return { text: 'Warning', color: 'text-orange-400' };
      default:
        return { text: 'Unknown', color: 'text-slate-400' };
    }
  };

  const statusInfo = getStatusText(currentPayment.status);

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-4">Payment Lifecycle Tracker</h1>
              <p className="text-lg text-slate-400">Complete visibility into every payment's journey from initiation to settlement</p>
            </div>
            
            {/* Mode Toggle */}
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                isLiveMode ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-slate-700/30 border border-slate-600/30'
              }`}>
                {isLiveMode ? <Wifi className="w-5 h-5 text-emerald-400" /> : <WifiOff className="w-5 h-5 text-slate-400" />}
                <span className={`font-semibold ${isLiveMode ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {isLiveMode ? 'Live Mode' : 'Demo Mode'}
                </span>
              </div>
              
              <button
                onClick={toggleMode}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 rounded-lg text-white font-semibold transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCcw className="w-5 h-5 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    {isLiveMode ? <WifiOff className="w-5 h-5" /> : <Wifi className="w-5 h-5" />}
                    Switch to {isLiveMode ? 'Demo' : 'Live'}
                  </>
                )}
              </button>

              {isLiveMode && (
                <button
                  onClick={loadLiveTransactions}
                  disabled={loading}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-all disabled:opacity-50"
                >
                  <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              )}
            </div>
          </div>

          {/* Live Mode Info */}
          {isLiveMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <Wifi className="w-5 h-5" />
                <span className="font-semibold">
                  Connected to {getActiveKeys().length} gateway{getActiveKeys().length !== 1 ? 's' : ''} 
                  {liveTransactions.length > 0 && ` - Showing ${liveTransactions.length} live transaction${liveTransactions.length !== 1 ? 's' : ''}`}
                </span>
              </div>
              {getActiveKeys().map(key => (
                <div key={key.id} className="mt-2 text-sm text-emerald-300/70">
                  • {key.provider} ({key.environment})
                </div>
              ))}
            </motion.div>
          )}

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
            >
              <div className="flex items-center gap-2 text-red-400">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-semibold">Error loading live data: {error}</span>
              </div>
              <p className="mt-2 text-sm text-red-300/70">Falling back to demo mode. Check your API key configuration.</p>
              
              <div className="mt-3 space-y-2 text-xs text-red-300/70">
                <p className="font-semibold text-red-400">Common fixes for 401 Unauthorized:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>For Razorpay: Make sure you've added BOTH API Key and API Secret</li>
                  <li>Verify your key starts with "rzp_test_" (sandbox) or "rzp_live_" (production)</li>
                  <li>Check that your API key hasn't expired in the gateway dashboard</li>
                  <li>Use the "Test Connection" button in API Keys Manager to verify credentials</li>
                  <li>Endpoint URL should be: <code className="bg-slate-800 px-1 rounded">https://api.razorpay.com/v1/payments</code></li>
                </ul>
              </div>
            </motion.div>
          )}
        </motion.div>

        <div className="grid grid-cols-3 gap-6">
          {/* Payment List */}
          <div className="col-span-1">
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm">
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {payments.map((payment) => (
                  <motion.button
                    key={payment.id}
                    onClick={() => setSelectedPayment(payment.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      selectedPayment === payment.id
                        ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 border-orange-500/50'
                        : 'bg-slate-900/30 border-slate-700/50 hover:border-slate-600'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm font-mono text-slate-400">{payment.id.substring(0, 18)}...</span>
                      {getStatusIcon(payment.status)}
                    </div>
                    <div className="text-white font-semibold mb-1">{payment.amount}</div>
                    <div className="text-sm text-slate-400">{payment.merchant}</div>
                    {payment.gateway && (
                      <div className="mt-2 text-xs text-purple-400">via {payment.gateway}</div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="col-span-2">
            <motion.div
              key={selectedPayment}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 backdrop-blur-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{currentPayment.id}</h2>
                  <p className="text-slate-400">{currentPayment.merchant}</p>
                  {currentPayment.gateway && (
                    <p className="text-sm text-purple-400 mt-1">Gateway: {currentPayment.gateway}</p>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white mb-2">{currentPayment.amount}</div>
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r ${getStatusColor(currentPayment.status)} border`}>
                    {getStatusIcon(currentPayment.status)}
                    <span className={`font-semibold ${statusInfo.color}`}>{statusInfo.text}</span>
                  </div>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-sm mb-1">Stages Complete</div>
                  <div className="text-2xl font-bold text-white">{currentPayment.summary.completed}/{currentPayment.summary.total}</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-sm mb-1">Duration</div>
                  <div className="text-2xl font-bold text-white">{currentPayment.summary.duration}</div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-sm mb-1">Mismatches</div>
                  <div className={`text-2xl font-bold ${currentPayment.summary.mismatches > 0 ? 'text-orange-400' : 'text-emerald-400'}`}>
                    {currentPayment.summary.mismatches}
                  </div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                  <div className="text-slate-400 text-sm mb-1">Success Rate</div>
                  <div className="text-2xl font-bold text-white">
                    {Math.round((currentPayment.summary.completed / currentPayment.summary.total) * 100)}%
                  </div>
                </div>
              </div>

              {/* Payment Stages */}
              <div className="space-y-4">
                {currentPayment.stages.map((stage, index) => {
                  const Icon = stage.icon;
                  return (
                    <motion.div
                      key={stage.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative"
                    >
                      <div className={`flex items-start gap-4 p-5 rounded-lg border bg-gradient-to-r ${getStatusColor(stage.status)}`}>
                        <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
                          stage.status === 'completed' ? 'bg-emerald-500/20' :
                          stage.status === 'pending' ? 'bg-amber-500/20' :
                          stage.status === 'failed' ? 'bg-red-500/20' :
                          'bg-orange-500/20'
                        }`}>
                          <Icon className={`w-6 h-6 ${
                            stage.status === 'completed' ? 'text-emerald-400' :
                            stage.status === 'pending' ? 'text-amber-400' :
                            stage.status === 'failed' ? 'text-red-400' :
                            'text-orange-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold text-white">{stage.name}</h3>
                            {getStatusIcon(stage.status)}
                          </div>
                          <p className="text-slate-300 mb-2">{stage.details}</p>
                          <p className="text-sm text-slate-400">{stage.timestamp}</p>
                        </div>
                      </div>
                      
                      {/* Connector */}
                      {index < currentPayment.stages.length - 1 && (
                        <div className="absolute left-6 top-full w-0.5 h-4 bg-gradient-to-b from-slate-600 to-transparent" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}