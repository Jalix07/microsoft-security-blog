'use client'

import Link from 'next/link'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Navigation() {
  return (
    <nav className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-400 hover:text-blue-300">
          🔒 Microsoft Security Blog
        </Link>

        <div className="flex gap-4 items-center">
          <Link
            href="/"
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/#topics"
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            Topics
          </Link>
          <div className="flex gap-3 text-slate-400">
            <a href="#" className="hover:text-blue-400 transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              <FaLinkedin size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              <FaTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
