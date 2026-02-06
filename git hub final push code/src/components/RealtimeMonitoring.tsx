import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, AlertCircle, CheckCircle, TrendingUp, TrendingDown, DollarSign, Users, Zap } from 'lucide-react';

export function RealtimeMonitoring() {
  const [liveData, setLiveData] = useState(generateInitialData());
  const [alerts, setAlerts] = useState(generateAlerts());

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => {
        const newData = [...prev.slice(1)];
        const lastValue = prev[prev.length - 1].value;
        const change = (Math.random() - 0.5) * 20;
        newData.push({
          time: new Date().toLocaleTimeString(),
          value: Math.max(0, lastValue + change),
          success: Math.floor(Math.random() * 100) + 150,
          failed: Math.floor(Math.random() * 10) + 2,
        });
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      label: 'Transactions/min',
      value: '1,247',
      change: '+12.3%',
      trend: 'up',
      icon: Activity,
      color: 'from-cyan-400 to-blue-500',
    },
    {
      label: 'Success Rate',
      value: '98.7%',
      change: '+0.4%',
      trend: 'up',
      icon: CheckCircle,
      color: 'from-emerald-400 to-green-500',
    },
    {
      label: 'Avg. Processing Time',
      value: '847ms',
      change: '-15.2%',
      trend: 'down',
      icon: Zap,
      color: 'from-purple-400 to-pink-500',
    },
    {
      label: 'Active Merchants',
      value: '3,421',
      change: '+8.9%',
      trend: 'up',
      icon: Users,
      color: 'from-orange-400 to-red-500',
    },
  ];

  const errorDistribution = [
    { name: 'Timeout', value: 45, color: '#ef4444' },
    { name: 'Auth Failed', value: 32, color: '#f97316' },
    { name: 'Insufficient Funds', value: 28, color: '#eab308' },
    { name: 'Network Error', value: 18, color: '#06b6d4' },
    { name: 'Invalid Card', value: 15, color: '#8b5cf6' },
  ];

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
              <h1 className="text-4xl font-bold text-white mb-2">Real-time Monitoring</h1>
              <p className="text-lg text-slate-400">Live payment flow analysis and error detection</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-lg">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-400 font-medium">Live</span>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${
                    metric.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
                  }`}>
                    {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {metric.change}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm text-slate-400">{metric.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Real-time Transaction Flow */}
          <div className="col-span-2 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Transaction Flow</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={liveData}>
                <defs>
                  <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFailed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Area type="monotone" dataKey="success" stroke="#10b981" fill="url(#colorSuccess)" />
                <Area type="monotone" dataKey="failed" stroke="#ef4444" fill="url(#colorFailed)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Error Distribution */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Error Distribution</h2>
            <div className="space-y-4">
              {errorDistribution.map((error, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-300">{error.name}</span>
                    <span className="text-sm font-semibold text-white">{error.value}</span>
                  </div>
                  <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(error.value / 45) * 100}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: error.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Alerts */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Live Alerts & Mismatches</h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-lg border flex items-start gap-4 ${
                  alert.severity === 'critical'
                    ? 'bg-red-500/10 border-red-500/30'
                    : alert.severity === 'warning'
                    ? 'bg-orange-500/10 border-orange-500/30'
                    : 'bg-cyan-500/10 border-cyan-500/30'
                }`}
              >
                <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  alert.severity === 'critical' ? 'text-red-400' :
                  alert.severity === 'warning' ? 'text-orange-400' : 'text-cyan-400'
                }`} />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-white">{alert.title}</h3>
                    <span className="text-xs text-slate-400">{alert.time}</span>
                  </div>
                  <p className="text-sm text-slate-300 mb-2">{alert.description}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-mono text-slate-400">{alert.txnId}</span>
                    <button className="text-xs text-cyan-400 hover:text-cyan-300">
                      Investigate →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function generateInitialData() {
  const data = [];
  for (let i = 10; i >= 0; i--) {
    const date = new Date();
    date.setSeconds(date.getSeconds() - i * 3);
    data.push({
      time: date.toLocaleTimeString(),
      value: Math.floor(Math.random() * 50) + 100,
      success: Math.floor(Math.random() * 100) + 150,
      failed: Math.floor(Math.random() * 10) + 2,
    });
  }
  return data;
}

function generateAlerts() {
  return [
    {
      id: '1',
      severity: 'critical',
      title: 'Settlement Mismatch Detected',
      description: 'Razorpay reported success but HDFC settlement not received after 5 minutes',
      txnId: 'TXN-2024-891248',
      time: '2 min ago',
    },
    {
      id: '2',
      severity: 'warning',
      title: 'Unusual Retry Pattern',
      description: 'Transaction retried 4 times across Paytm and PhonePe gateways',
      txnId: 'TXN-2024-891247',
      time: '5 min ago',
    },
    {
      id: '3',
      severity: 'info',
      title: 'UPI Transaction Delay',
      description: 'NPCI confirmation pending for UPI transaction beyond normal time',
      txnId: 'TXN-2024-891246',
      time: '8 min ago',
    },
    {
      id: '4',
      severity: 'critical',
      title: 'Reconciliation Failure',
      description: 'Amount mismatch between gateway (₹1,00,000) and bank settlement (₹99,800)',
      txnId: 'TXN-2024-891245',
      time: '12 min ago',
    },
  ];
}