import { motion } from 'motion/react';
import { ArrowRight, Shield, TrendingUp, Eye, Zap, Globe, CheckCircle } from 'lucide-react';
import { Card3D } from './Card3D';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
}

export function HomePage({ setActiveTab }: HomePageProps) {
  const features = [
    {
      icon: Eye,
      title: 'Unified Lifecycle Tracker',
      description: 'Complete visibility into every payment journey from initiation to settlement',
      color: 'from-orange-400 to-pink-500',
      tab: 'lifecycle',
    },
    {
      icon: Zap,
      title: 'Real-time Detection',
      description: 'Instant mismatch and error detection across all payment touchpoints',
      color: 'from-pink-400 to-purple-500',
      tab: 'monitoring',
    },
    {
      icon: TrendingUp,
      title: 'Risk Prediction Engine',
      description: 'ML-powered forecasting of reconciliation failures and fraud patterns',
      color: 'from-purple-400 to-indigo-500',
      tab: 'prediction',
    },
    {
      icon: Shield,
      title: 'Root Cause Analysis',
      description: 'Automated diagnosis of payment failures with actionable insights',
      color: 'from-indigo-400 to-cyan-500',
      tab: 'analytics',
    },
  ];

  const stats = [
    { value: '99.8%', label: 'Detection Accuracy', icon: CheckCircle },
    { value: '<100ms', label: 'Real-time Response', icon: Zap },
    { value: '47%', label: 'Faster Reconciliation', icon: TrendingUp },
    { value: '₹2.4Cr', label: 'Losses Prevented', icon: Shield },
  ];

  const impacts = [
    'Transparent financial reporting, eliminating hidden losses',
    'Strategic insights for executives and RBI compliance',
    'Faster reconciliation and reduced manual effort',
    'Early risk detection and proactive fraud prevention',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-8">
              <Globe className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-orange-400 font-medium">Solving India's Payment Opacity</span>
            </div>

            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-orange-200 to-pink-400 bg-clip-text text-transparent">
              Global Payment Intelligence System
            </h1>
            
            <p className="text-xl text-slate-300 mb-4 leading-relaxed">
              Unifying fragmented payment data across UPI, cards, wallets, and netbanking to reconstruct complete lifecycle stories, detect hidden losses, and predict future risks
            </p>

            <p className="text-lg text-slate-400 mb-10">
              No more payments vanishing mid-journey across payment gateways, banks, and reconciliation systems
            </p>

            <div className="flex gap-4 justify-center">
              <motion.button 
                onClick={() => setActiveTab('lifecycle')}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-600 rounded-lg font-medium text-white flex items-center gap-2 hover:shadow-lg hover:shadow-orange-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Platform
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button 
                onClick={() => setActiveTab('monitoring')}
                className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-lg font-medium text-slate-300 hover:bg-slate-800 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Live Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-4 gap-6 mt-20"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-6 backdrop-blur-sm hover:border-orange-500/30 transition-all"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <Icon className="w-8 h-8 text-orange-400 mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Core Intelligence Modules</h2>
            <p className="text-lg text-slate-400">Advanced capabilities powering payment transparency across India</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl p-8 hover:border-orange-500/50 transition-all cursor-pointer"
                  onClick={() => setActiveTab(feature.tab)}
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-4">{feature.description}</p>
                  <div className="flex items-center gap-2 text-orange-400 font-medium">
                    <span>Explore Module</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                  
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 blur-3xl group-hover:opacity-20 transition-opacity rounded-full`} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Gap & Solution */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-4">The Problem in India</h3>
              <div className="space-y-4 text-slate-300">
                <p>• Payments vanish across UPI, cards, wallets, netbanking</p>
                <p>• Razorpay, Paytm show success but settlement missing</p>
                <p>• Banks confirm deposits but gateway reports differ</p>
                <p>• No unified system for NPCI, bank, gateway correlation</p>
                <p>• Hidden losses in lakhs distort financial records</p>
                <p>• CFOs and RBI auditors lack true visibility</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-500/10 to-pink-500/10 border border-orange-500/30 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-4">Our Solution</h3>
              <div className="space-y-4 text-slate-300">
                <p>• Unified payment lifecycle across all Indian gateways</p>
                <p>• Real-time correlation of UPI, IMPS, NEFT, RTGS flows</p>
                <p>• Automated mismatch detection for reconciliation</p>
                <p>• ML-powered risk prediction for Indian merchants</p>
                <p>• Root cause analysis with RBI compliance insights</p>
                <p>• Complete transparency for executives and auditors</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expected Impact */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Expected Impact</h2>
            <p className="text-lg text-slate-400">Transforming payment operations across Indian enterprises</p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {impacts.map((impact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 border border-orange-500/20 rounded-xl p-6 flex items-start gap-4 hover:border-orange-500/40 transition-all"
                whileHover={{ scale: 1.02 }}
              >
                <CheckCircle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                <p className="text-slate-300">{impact}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Users */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-12">Built For Indian Stakeholders</h2>
          <div className="grid grid-cols-3 gap-8">
            <motion.div 
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 hover:border-orange-500/30 transition-all"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-white mb-2">Businesses</h3>
              <p className="text-slate-400">E-commerce, fintech, D2C brands, MSME merchants</p>
            </motion.div>
            <motion.div 
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 hover:border-orange-500/30 transition-all"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl mb-4">🏦</div>
              <h3 className="text-xl font-bold text-white mb-2">Financial Institutions</h3>
              <p className="text-slate-400">Banks, payment gateways, NPCI, reconciliation teams</p>
            </motion.div>
            <motion.div 
              className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 hover:border-orange-500/30 transition-all"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-white mb-2">Executives & Regulators</h3>
              <p className="text-slate-400">CFOs, compliance officers, RBI auditors</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}