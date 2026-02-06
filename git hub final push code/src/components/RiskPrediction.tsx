import { motion } from 'motion/react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Brain, AlertTriangle, TrendingUp, Shield, Target, Zap } from 'lucide-react';

export function RiskPrediction() {
  const riskScores = [
    { merchant: 'Flipkart', score: 87, trend: 'stable', transactions: 1247 },
    { merchant: 'Amazon Pay', score: 45, trend: 'improving', transactions: 892 },
    { merchant: 'Paytm Business', score: 92, trend: 'declining', transactions: 2134 },
    { merchant: 'Razorpay Store', score: 23, trend: 'critical', transactions: 456 },
    { merchant: 'PhonePe Merchant', score: 78, trend: 'stable', transactions: 1689 },
  ];

  const failurePredictions = [
    { hour: '00:00', predicted: 12, actual: 10 },
    { hour: '04:00', predicted: 8, actual: 9 },
    { hour: '08:00', predicted: 25, actual: 23 },
    { hour: '12:00', predicted: 45, actual: 42 },
    { hour: '16:00', predicted: 52, actual: 51 },
    { hour: '20:00', predicted: 38, actual: 35 },
  ];

  const riskFactors = [
    { name: 'Network Timeout', value: 35, color: '#ef4444' },
    { name: 'Fraud Score', value: 25, color: '#f97316' },
    { name: 'Gateway Issues', value: 20, color: '#eab308' },
    { name: 'Bank Delays', value: 15, color: '#06b6d4' },
    { name: 'Other', value: 5, color: '#8b5cf6' },
  ];

  const mlMetrics = [
    { label: 'Model Accuracy', value: '94.3%', icon: Target, color: 'from-emerald-400 to-green-500' },
    { label: 'Predictions/sec', value: '12.4K', icon: Zap, color: 'from-cyan-400 to-blue-500' },
    { label: 'False Positives', value: '2.1%', icon: AlertTriangle, color: 'from-orange-400 to-red-500' },
    { label: 'Training Data', value: '8.9M', icon: Brain, color: 'from-purple-400 to-pink-500' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30';
    if (score >= 50) return 'text-amber-400 bg-amber-500/20 border-amber-500/30';
    return 'text-red-400 bg-red-500/20 border-red-500/30';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'declining':
        return <TrendingUp className="w-4 h-4 text-orange-400 rotate-180" />;
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      default:
        return <Shield className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">ML Risk Prediction Engine</h1>
              <p className="text-lg text-slate-400">AI-powered forecasting of payment failures and fraud patterns</p>
            </div>
          </div>
        </motion.div>

        {/* ML Metrics */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {mlMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm text-slate-400">{metric.label}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Failure Predictions */}
          <div className="col-span-2 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Predicted vs. Actual Failures (24h)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={failurePredictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="hour" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#a855f7" 
                  strokeWidth={3}
                  dot={{ fill: '#a855f7', r: 4 }}
                  name="Predicted"
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: '#06b6d4', r: 4 }}
                  name="Actual"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full" />
                <span className="text-sm text-slate-400">ML Predicted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-cyan-500 rounded-full" />
                <span className="text-sm text-slate-400">Actual Failures</span>
              </div>
            </div>
          </div>

          {/* Risk Factor Distribution */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Risk Factors</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={riskFactors}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {riskFactors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {riskFactors.map((factor, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: factor.color }} />
                    <span className="text-sm text-slate-300">{factor.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">{factor.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Merchant Risk Scores */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Merchant Risk Assessment</h2>
          <div className="space-y-4">
            {riskScores.map((merchant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{merchant.merchant}</h3>
                      <p className="text-sm text-slate-400">{merchant.transactions.toLocaleString()} transactions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {getTrendIcon(merchant.trend)}
                    <div className={`px-4 py-2 rounded-lg border font-bold ${getScoreColor(merchant.score)}`}>
                      {merchant.score}
                    </div>
                  </div>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${merchant.score}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                    className={`h-full rounded-full ${
                      merchant.score >= 80 ? 'bg-emerald-500' :
                      merchant.score >= 50 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Prediction Insights */}
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-xl p-6">
            <AlertTriangle className="w-8 h-8 text-red-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">High Risk Alert</h3>
            <p className="text-slate-300 text-sm mb-3">
              Razorpay Store showing critical failure patterns. Expected 67% increase in UPI failures in next 6 hours.
            </p>
            <button className="text-sm text-red-400 hover:text-red-300">
              View Details →
            </button>
          </div>

          <div className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 border border-emerald-500/30 rounded-xl p-6">
            <TrendingUp className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Improvement Detected</h3>
            <p className="text-slate-300 text-sm mb-3">
              Amazon Pay showing 34% reduction in predicted failures after NPCI optimization.
            </p>
            <button className="text-sm text-emerald-400 hover:text-emerald-300">
              View Analysis →
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl p-6">
            <Brain className="w-8 h-8 text-purple-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Model Update</h3>
            <p className="text-slate-300 text-sm mb-3">
              ML model retrained with 450K new transactions. Accuracy improved from 92.1% to 94.3%.
            </p>
            <button className="text-sm text-purple-400 hover:text-purple-300">
              View Changelog →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}