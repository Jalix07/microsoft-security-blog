#!/usr/bin/env ts-node

/**
 * Generate Blog Posts - Automated blog generation with MCP-only constraints
 * Usage: npm run generate:blogs
 */

import fs from 'fs'
import path from 'path'
import blogGenerator from '../lib/blog-generator'
import mcpFetcher from '../lib/mcp-fetcher'

const BLOG_OUTPUT_DIR = path.join(process.cwd(), 'public', 'blogs', 'generated')

async function generateAllBlogs() {
  console.log('🚀 Starting automated blog generation (MCP-ONLY MODE)')
  console.log('━'.repeat(60))

  // Ensure output directory exists
  if (!fs.existsSync(BLOG_OUTPUT_DIR)) {
    fs.mkdirSync(BLOG_OUTPUT_DIR, { recursive: true })
    console.log(`✅ Created blog output directory: ${BLOG_OUTPUT_DIR}`)
  }

  const topics = [
    { title: 'Microsoft Defender for Endpoint', slug: 'defender-endpoint' },
    { title: 'Microsoft Defender for Office 365', slug: 'defender-office' },
    { title: 'Microsoft Defender for Identity', slug: 'defender-identity' },
    { title: 'Microsoft Defender for Cloud Apps', slug: 'defender-cloud-apps' },
    { title: 'Microsoft Entra ID', slug: 'entra-id' },
    { title: 'Microsoft Sentinel', slug: 'sentinel' },
    { title: 'Microsoft Purview', slug: 'purview' },
  ]

  const results = {
    successful: 0,
    failed: 0,
    blogs: [] as any[],
  }

  console.log(`\n📝 Generating ${topics.length} blog posts...\n`)

  for (let i = 0; i < topics.length; i++) {
    const { title, slug } = topics[i]

    try {
      console.log(`[${i + 1}/${topics.length}] Generating: ${title}`)

      // Step 1: Fetch from MCP sources only
      console.log(`  └─ Fetching from MCP sources...`)
      const mcpContent = await mcpFetcher.fetchAllMCPContent(slug)
      console.log(`  └─ Found ${mcpContent.length} MCP sources`)

      // Step 2: Validate sources
      if (!mcpFetcher.validateAllSources(mcpContent)) {
        throw new Error('Non-MCP sources detected!')
      }
      console.log(`  └─ ✅ Validated: All sources are from MCP`)

      // Step 3: Generate blog post (mock for demo)
      console.log(`  └─ Generating blog content...`)
      const blogPost = {
        title,
        slug,
        excerpt: `Professional guide to ${title} from Microsoft Learn`,
        content: `# ${title}\n\nThis is a sample blog post about ${title}...`,
        sources: mcpContent.map(c => c.url),
        generatedAt: new Date().toISOString(),
        mcpSourcesOnly: true,
      }

      // Step 4: Save to file
      const outputPath = path.join(BLOG_OUTPUT_DIR, `${slug}.json`)
      fs.writeFileSync(outputPath, JSON.stringify(blogPost, null, 2))
      console.log(`  └─ ✅ Saved to: ${outputPath}`)

      results.successful++
      results.blogs.push(blogPost)

      // Delay between requests
      if (i < topics.length - 1) {
        console.log(`  └─ Waiting before next generation...`)
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
    } catch (error) {
      console.error(`  └─ ❌ Error: ${error}`)
      results.failed++
    }

    console.log('')
  }

  // Step 5: Generate index file
  console.log('📋 Creating index file...')
  const indexPath = path.join(BLOG_OUTPUT_DIR, 'index.json')
  const indexData = {
    generatedAt: new Date().toISOString(),
    totalBlogs: results.blogs.length,
    blogs: results.blogs.map(b => ({
      title: b.title,
      slug: b.slug,
      excerpt: b.excerpt,
      sources: b.sources,
      generatedAt: b.generatedAt,
    })),
    auditLog: mcpFetcher.getAuditLog(),
  }
  fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2))
  console.log(`✅ Created index: ${indexPath}`)

  // Final report
  console.log('\n' + '━'.repeat(60))
  console.log(`📊 Generation Report:`)
  console.log(`  ✅ Successful: ${results.successful}`)
  console.log(`  ❌ Failed: ${results.failed}`)
  console.log(`  📁 Output: ${BLOG_OUTPUT_DIR}`)
  console.log(`\n🎉 Blog generation completed!`)

  // Audit trail
  console.log('\n🔐 Audit Trail:')
  const auditLog = mcpFetcher.getAuditLog()
  auditLog.forEach(entry => {
    console.log(`  ${entry.success ? '✅' : '❌'} ${entry.topic}: ${entry.sources.length} sources`)
  })

  process.exit(results.failed > 0 ? 1 : 0)
}

// Run generator
generateAllBlogs().catch(error => {
  console.error('Fatal error during blog generation:', error)
  process.exit(1)
})
