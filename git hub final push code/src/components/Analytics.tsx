import { motion } from 'motion/react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Search, TrendingDown, AlertCircle, DollarSign, Clock, Globe, Filter } from 'lucide-react';

export function Analytics() {
  const rootCauseData = [
    { cause: 'UPI Timeout', count: 342, impact: '₹45,20,000', avgTime: '8.2s' },
    { cause: 'Insufficient Balance', count: 289, impact: '₹12,45,000', avgTime: '2.1s' },
    { cause: 'Card Declined', count: 256, impact: '₹18,90,000', avgTime: '3.4s' },
    { cause: 'Gateway Error', count: 178, impact: '₹67,80,000', avgTime: '12.5s' },
    { cause: 'NPCI Downtime', count: 145, impact: '₹89,20,000', avgTime: '4.7s' },
    { cause: 'Invalid VPA', count: 123, impact: '₹8,34,000', avgTime: '1.8s' },
  ];

  const gatewayPerformance = [
    { gateway: 'Razorpay', success: 98.7, latency: 245, volume: 45678 },
    { gateway: 'Paytm', success: 97.2, latency: 412, volume: 32145 },
    { gateway: 'PhonePe', success: 96.8, latency: 356, volume: 28934 },
    { gateway: 'Cashfree', success: 99.1, latency: 189, volume: 51234 },
  ];

  const reconciliationTrends = [
    { date: 'Jan 18', matched: 1245, unmatched: 23, pending: 45 },
    { date: 'Jan 19', matched: 1389, unmatched: 18, pending: 32 },
    { date: 'Jan 20', matched: 1456, unmatched: 31, pending: 28 },
    { date: 'Jan 21', matched: 1523, unmatched: 15, pending: 41 },
    { date: 'Jan 22', matched: 1612, unmatched: 27, pending: 35 },
    { date: 'Jan 23', matched: 1547, unmatched: 19, pending: 38 },
  ];

  const geographicData = [
    { region: 'North America', successRate: 98.5, volume: 45000, failures: 675 },
    { region: 'Europe', successRate: 97.8, volume: 38000, failures: 836 },
    { region: 'Asia Pacific', successRate: 96.2, volume: 52000, failures: 1976 },
    { region: 'Latin America', successRate: 94.1, volume: 18000, failures: 1062 },
    { region: 'Middle East', successRate: 95.7, volume: 12000, failures: 516 },
  ];

  const radarData = [
    { metric: 'Success Rate', value: 98.5 },
    { metric: 'Speed', value: 92.3 },
    { metric: 'Reliability', value: 96.7 },
    { metric: 'Security', value: 99.1 },
    { metric: 'Coverage', value: 87.4 },
    { metric: 'Cost Efficiency', value: 91.8 },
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
              <h1 className="text-4xl font-bold text-white mb-2">Analytics & Root Cause Analysis</h1>
              <p className="text-lg text-slate-400">Deep insights into payment failures and system performance</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 flex items-center gap-2 hover:bg-slate-700 transition-all">
                <Filter className="w-4 h-4" />
                Filters
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-white flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
                Export Report
              </button>
            </div>
          </div>
        </motion.div>

        {/* Root Cause Analysis */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Root Cause Distribution (Last 7 Days)</h2>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Search className="w-4 h-4" />
              <span>1,333 Total Failures Analyzed</span>
            </div>
          </div>

          <div className="space-y-3">
            {rootCauseData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4 hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-1">{item.cause}</h3>
                      <div className="flex items-center gap-6 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          <TrendingDown className="w-3 h-3" />
                          {item.count} failures
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {item.impact} lost
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Avg: {item.avgTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-cyan-400 text-sm hover:bg-cyan-500/20 transition-all">
                    Investigate
                  </button>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / 342) * 100}%` }}
                    transition={{ delay: index * 0.05 + 0.2, duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Gateway Performance */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Gateway Performance Comparison</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gatewayPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="gateway" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="success" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-4 gap-4 mt-6">
              {gatewayPerformance.map((gateway, index) => (
                <div key={index} className="text-center">
                  <div className="text-sm text-slate-400 mb-1">{gateway.gateway}</div>
                  <div className="text-xs text-slate-500">{gateway.latency}ms latency</div>
                </div>
              ))}
            </div>
          </div>

          {/* System Health Radar */}
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Overall System Health</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                <PolarRadiusAxis stroke="#94a3b8" domain={[0, 100]} />
                <Radar 
                  name="Performance" 
                  dataKey="value" 
                  stroke="#06b6d4" 
                  fill="#06b6d4" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reconciliation Trends */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Reconciliation Status Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reconciliationTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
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
                dataKey="matched" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                name="Matched"
              />
              <Line 
                type="monotone" 
                dataKey="unmatched" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ fill: '#ef4444', r: 4 }}
                name="Unmatched"
              />
              <Line 
                type="monotone" 
                dataKey="pending" 
                stroke="#eab308" 
                strokeWidth={3}
                dot={{ fill: '#eab308', r: 4 }}
                name="Pending"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Geographic Analysis */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Globe className="w-6 h-6 text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Geographic Performance Analysis</h2>
          </div>
          <div className="grid grid-cols-5 gap-4">
            {geographicData.map((region, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 border border-slate-700/50 rounded-lg p-4"
              >
                <h3 className="font-semibold text-white mb-3">{region.region}</h3>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Success Rate</div>
                    <div className={`text-lg font-bold ${
                      region.successRate >= 97 ? 'text-emerald-400' :
                      region.successRate >= 95 ? 'text-amber-400' : 'text-red-400'
                    }`}>
                      {region.successRate}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Volume</div>
                    <div className="text-sm text-slate-300">{region.volume.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 mb-1">Failures</div>
                    <div className="text-sm text-red-400">{region.failures}</div>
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