'use client'

import { FaShieldAlt, FaServer, FaKey, FaCloud, FaDatabase, FaEye, FaLock } from 'react-icons/fa'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  const topics = [
    {
      title: 'Defender for Endpoint',
      description: 'Advanced threat protection for devices and endpoints',
      icon: FaServer,
      slug: 'defender-endpoint',
      color: 'from-blue-600 to-blue-800',
    },
    {
      title: 'Defender for Office 365',
      description: 'Email, collaboration, and data protection',
      icon: FaShieldAlt,
      slug: 'defender-office',
      color: 'from-purple-600 to-purple-800',
    },
    {
      title: 'Defender for Identity',
      description: 'Identity threat detection and response',
      icon: FaKey,
      slug: 'defender-identity',
      color: 'from-green-600 to-green-800',
    },
    {
      title: 'Defender for Cloud Apps',
      description: 'Cloud application security and monitoring',
      icon: FaCloud,
      slug: 'defender-cloud-apps',
      color: 'from-orange-600 to-orange-800',
    },
    {
      title: 'Microsoft Entra ID',
      description: 'Identity management and access control',
      icon: FaLock,
      slug: 'entra-id',
      color: 'from-red-600 to-red-800',
    },
    {
      title: 'Microsoft Sentinel',
      description: 'SIEM and security monitoring platform',
      icon: FaEye,
      slug: 'sentinel',
      color: 'from-indigo-600 to-indigo-800',
    },
    {
      title: 'Microsoft Purview',
      description: 'Data governance and compliance management',
      icon: FaDatabase,
      slug: 'purview',
      color: 'from-cyan-600 to-cyan-800',
    },
  ]

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold text-blue-300 mb-4">
            Microsoft Security Blog
          </h1>
          <p className="text-2xl text-slate-300 mb-8">
            Expert guides on Microsoft's comprehensive security platform
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover how to implement, configure, and optimize Microsoft Security solutions including Defender, Entra ID, Sentinel, and Purview. All content sourced from official Microsoft Learn documentation.
          </p>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {topics.map((topic, index) => {
            const Icon = topic.icon
            return (
              <motion.div
                key={topic.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/blog/${topic.slug}`}>
                  <div className={`bg-gradient-to-br ${topic.color} rounded-xl p-6 h-full cursor-pointer hover:shadow-2xl transition-all transform hover:scale-105`}>
                    <Icon className="text-4xl text-white mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{topic.title}</h3>
                    <p className="text-white/80 text-sm">{topic.description}</p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 backdrop-blur-lg rounded-xl p-8 border border-slate-700"
        >
          <h2 className="text-2xl font-bold text-blue-300 mb-6 text-center">
            About This Blog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2">100%</div>
              <div className="text-slate-400">Microsoft Learn Content</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-400 mb-2">Weekly</div>
              <div className="text-slate-400">Automated Updates</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-400 mb-2">7</div>
              <div className="text-slate-400">Security Topics</div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-900/30 rounded-lg border border-blue-700/50">
            <p className="text-slate-300 text-sm">
              💡 <strong>MCP-Only Promise:</strong> All content is generated exclusively from official Microsoft Learn and Azure documentation using MCP servers. No external sources or general knowledge is used.
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
