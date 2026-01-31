/**
 * Blog Generator with MCP-Only Constraints
 * Generates blog posts using ONLY Microsoft Learn and Azure documentation
 */

import { OpenAIClient, AzureKeyCredential } from '@azure/openai'
import mcpFetcher, { MCPContent } from './mcp-fetcher'

interface BlogPost {
  title: string
  slug: string
  content: string
  excerpt: string
  sources: string[]
  generatedAt: Date
  mcpSourcesOnly: boolean
}

class BlogGenerator {
  private client: OpenAIClient
  private deploymentName: string
  private mcpOnlyMode: boolean

  constructor() {
    const endpoint = process.env.AZURE_OPENAI_ENDPOINT || ''
    const apiKey = process.env.AZURE_OPENAI_KEY || ''
    this.deploymentName = process.env.AZURE_OPENAI_DEPLOYMENT || 'gpt-4'
    this.mcpOnlyMode = process.env.MCP_ONLY_MODE === 'true'

    if (!endpoint || !apiKey) {
      throw new Error('Azure OpenAI credentials not configured')
    }

    this.client = new OpenAIClient(endpoint, new AzureKeyCredential(apiKey))
  }

  /**
   * System prompt that enforces MCP-only constraints
   */
  private getSystemPrompt(mcpContent: MCPContent[]): string {
    const sources = mcpContent.map(c => `- ${c.title}: ${c.url}`).join('\n')

    return `You are a technical blog writer specializing in Microsoft security solutions.

CRITICAL CONSTRAINTS - YOU MUST FOLLOW THESE RULES:
1. ONLY use the Microsoft Learn and Azure documentation provided below
2. NEVER use general knowledge, training data, or external information
3. ALL claims MUST be directly supported by the provided sources
4. If information is not in the provided sources, say "According to Microsoft documentation..." and cite the source
5. Do NOT make up, infer, or extrapolate information
6. Always cite your sources with markdown links when making claims
7. Provide practical, actionable information based on official Microsoft guidance

AVAILABLE SOURCES (MCP ONLY):
${sources}

Write blog posts that are:
- Technically accurate and detailed
- Well-structured with clear sections
- Practical and actionable
- Fully sourced from provided MCP content
- Suitable for IT professionals and security engineers`
  }

  /**
   * Generate a blog post from MCP sources only
   */
  async generateBlogPost(topic: string, title: string, slug: string): Promise<BlogPost> {
    console.log(`[BLOG-GEN] Starting blog generation for: ${topic}`)

    try {
      // Fetch ONLY from MCP sources
      const mcpContent = await mcpFetcher.fetchAllMCPContent(slug)

      if (mcpContent.length === 0) {
        throw new Error(`No MCP content found for topic: ${topic}`)
      }

      // Validate all sources are from MCP
      if (!mcpFetcher.validateAllSources(mcpContent)) {
        throw new Error('Attempted to use non-MCP sources!')
      }

      const formattedContent = mcpFetcher.formatContentForGeneration(mcpContent)

      // Generate blog content using Azure OpenAI
      const systemPrompt = this.getSystemPrompt(mcpContent)

      const messages = [
        {
          role: 'user' as const,
          content: `Write a comprehensive blog post about "${title}" using ONLY the provided Microsoft Learn and Azure documentation sources.

The blog post should:
1. Have a clear introduction explaining what the topic is
2. Include key features and capabilities
3. Provide implementation guidance
4. Include security best practices
5. End with a conclusion and call to action
6. Cite sources throughout using markdown links

Sources to use:
${formattedContent}

Write the blog post in markdown format.`,
        },
      ]

      console.log(`[BLOG-GEN] Calling Azure OpenAI with MCP-only constraints...`)

      const response = await this.client.getChatCompletions(
        this.deploymentName,
        messages,
        {
          systemPrompt: systemPrompt,
          temperature: 0.7,
          maxTokens: 2000,
          topP: 0.95,
        }
      )

      const blogContent =
        response.choices[0]?.message?.content || 'Failed to generate content'

      // Create excerpt (first 200 characters)
      const excerpt = blogContent.substring(0, 200).replace(/[#*]/g, '').trim() + '...'

      const blogPost: BlogPost = {
        title,
        slug,
        content: blogContent,
        excerpt,
        sources: mcpContent.map(c => c.url),
        generatedAt: new Date(),
        mcpSourcesOnly: true,
      }

      console.log(`[BLOG-GEN] Successfully generated blog post: ${title}`)
      return blogPost
    } catch (error) {
      console.error(`[BLOG-GEN] Error generating blog post: ${error}`)
      throw error
    }
  }

  /**
   * Generate all blog posts for security topics
   */
  async generateAllBlogPosts(): Promise<BlogPost[]> {
    const topics = [
      {
        topic: 'Defender for Endpoint',
        slug: 'defender-endpoint',
      },
      {
        topic: 'Defender for Office 365',
        slug: 'defender-office',
      },
      {
        topic: 'Defender for Identity',
        slug: 'defender-identity',
      },
      {
        topic: 'Defender for Cloud Apps',
        slug: 'defender-cloud-apps',
      },
      {
        topic: 'Microsoft Entra ID',
        slug: 'entra-id',
      },
      {
        topic: 'Microsoft Sentinel',
        slug: 'sentinel',
      },
      {
        topic: 'Microsoft Purview',
        slug: 'purview',
      },
    ]

    const blogPosts: BlogPost[] = []

    for (const { topic, slug } of topics) {
      try {
        const post = await this.generateBlogPost(topic, topic, slug)
        blogPosts.push(post)

        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 2000))
      } catch (error) {
        console.error(`Failed to generate blog post for ${topic}:`, error)
      }
    }

    return blogPosts
  }
}

export default new BlogGenerator()
