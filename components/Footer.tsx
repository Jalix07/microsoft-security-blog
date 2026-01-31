'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-900/80 border-t border-slate-700 mt-16">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-blue-400 font-bold mb-4">About</h3>
            <p className="text-slate-400 text-sm">
              Microsoft Security Blog provides in-depth guides and tutorials sourced exclusively from official Microsoft Learn documentation.
            </p>
          </div>
          <div>
            <h3 className="text-blue-400 font-bold mb-4">Topics</h3>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>
                <Link href="/blog/defender-endpoint" className="hover:text-blue-400">
                  Defender for Endpoint
                </Link>
              </li>
              <li>
                <Link href="/blog/defender-office" className="hover:text-blue-400">
                  Defender for Office 365
                </Link>
              </li>
              <li>
                <Link href="/blog/entra-id" className="hover:text-blue-400">
                  Entra ID
                </Link>
              </li>
              <li>
                <Link href="/blog/sentinel" className="hover:text-blue-400">
                  Microsoft Sentinel
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-blue-400 font-bold mb-4">Resources</h3>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>
                <a
                  href="https://learn.microsoft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400"
                >
                  Microsoft Learn
                </a>
              </li>
              <li>
                <a
                  href="https://docs.microsoft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400"
                >
                  Microsoft Docs
                </a>
              </li>
              <li>
                <a
                  href="https://azure.microsoft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400"
                >
                  Azure Portal
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 text-center text-slate-400 text-sm">
          <p>
            © {new Date().getFullYear()} Microsoft Security Blog. Content sourced from official Microsoft Learn documentation.
          </p>
          <p className="mt-2">
            All content is generated with MCP-only constraints to ensure accuracy and compliance.
          </p>
        </div>
      </div>
    </footer>
  )
}
