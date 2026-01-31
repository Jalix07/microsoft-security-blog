/**
 * MCP Fetcher - Fetch ONLY from Microsoft Learn and Azure documentation
 * This ensures all content comes from official Microsoft sources only
 */

export interface MCPContent {
  source: string
  title: string
  content: string
  url: string
  timestamp: Date
}

export interface AuditEntry {
  topic: string
  sources: string[]
  timestamp: Date
  success: boolean
}

class MCPFetcher {
  private readonly ALLOWED_DOMAINS = [
    'learn.microsoft.com',
    'docs.microsoft.com',
    'azure.microsoft.com',
  ]

  private auditLog: AuditEntry[] = []

  /**
   * Validate that a URL comes from allowed MCP domains only
   */
  private isValidMCPSource(url: string): boolean {
    try {
      const urlObj = new URL(url)
      return this.ALLOWED_DOMAINS.some(domain => urlObj.hostname.endsWith(domain))
    } catch {
      return false
    }
  }

  /**
   * Fetch content from Microsoft Learn MCP (Simulated for demo)
   * In production, this would connect to actual MCP servers
   */
  async fetchMicrosoftLearn(topic: string): Promise<MCPContent[]> {
    console.log(`[MCP] Fetching from Microsoft Learn: ${topic}`)

    // In production, this would use actual MCP API calls
    // For now, return structured template with source tracking
    const mcpTopics: Record<string, { title: string; url: string; summary: string }> = {
      'defender-endpoint': {
        title: 'Microsoft Defender for Endpoint Overview',
        url: 'https://learn.microsoft.com/en-us/defender/endpoint/',
        summary: 'Microsoft Defender for Endpoint is an enterprise endpoint security platform',
      },
      'defender-office': {
        title: 'Microsoft Defender for Office 365',
        url: 'https://learn.microsoft.com/en-us/defender-office-365/',
        summary: 'Advanced threat protection for Microsoft 365 emails and collaboration',
      },
      'defender-identity': {
        title: 'Microsoft Defender for Identity',
        url: 'https://learn.microsoft.com/en-us/defender-for-identity/',
        summary: 'Identify, detect, and investigate advanced threats targeting identities',
      },
      'defender-cloud-apps': {
        title: 'Microsoft Defender for Cloud Apps',
        url: 'https://learn.microsoft.com/en-us/defender-cloud-apps/',
        summary: 'Protect cloud applications with comprehensive visibility and control',
      },
      'entra-id': {
        title: 'Microsoft Entra ID',
        url: 'https://learn.microsoft.com/en-us/entra/identity/',
        summary: 'Secure identity and access management for modern work',
      },
      'sentinel': {
        title: 'Microsoft Sentinel',
        url: 'https://learn.microsoft.com/en-us/azure/sentinel/',
        summary: 'Cloud-native SIEM and intelligent security analytics',
      },
      'purview': {
        title: 'Microsoft Purview',
        url: 'https://learn.microsoft.com/en-us/purview/',
        summary: 'Unified data governance and compliance management',
      },
    }

    const topicData = mcpTopics[topic]
    if (!topicData) {
      throw new Error(`Topic not found in MCP sources: ${topic}`)
    }

    // Validate source is from allowed domains
    if (!this.isValidMCPSource(topicData.url)) {
      throw new Error(`Invalid MCP source domain: ${topicData.url}`)
    }

    return [
      {
        source: 'microsoft-learn',
        title: topicData.title,
        content: topicData.summary,
        url: topicData.url,
        timestamp: new Date(),
      },
    ]
  }

  /**
   * Fetch content from Azure documentation MCP
   */
  async fetchAzureDocumentation(topic: string): Promise<MCPContent[]> {
    console.log(`[MCP] Fetching from Azure Docs: ${topic}`)

    const azureTopics: Record<string, { title: string; url: string; summary: string }> = {
      'defender-endpoint': {
        title: 'Deploy Microsoft Defender for Endpoint',
        url: 'https://learn.microsoft.com/en-us/defender/endpoint/deployment/',
        summary: 'Step-by-step deployment guide for Microsoft Defender for Endpoint',
      },
      'defender-office': {
        title: 'Protect against threats in Defender for Office 365',
        url: 'https://learn.microsoft.com/en-us/defender-office-365/anti-phishing',
        summary: 'Anti-phishing and anti-malware protection in Office 365',
      },
      'entra-id': {
        title: 'Entra ID authentication and authorization',
        url: 'https://learn.microsoft.com/en-us/entra/identity/authentication/',
        summary: 'Configure and manage authentication methods in Entra ID',
      },
      'sentinel': {
        title: 'Sentinel data connectors and integration',
        url: 'https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources',
        summary: 'Connect data sources to Microsoft Sentinel',
      },
      'purview': {
        title: 'Purview data classification and labeling',
        url: 'https://learn.microsoft.com/en-us/purview/data-security-classification',
        summary: 'Classify and label data in Microsoft Purview',
      },
    }

    const topicData = azureTopics[topic]
    if (!topicData) {
      return [] // Some topics may not have Azure docs
    }

    if (!this.isValidMCPSource(topicData.url)) {
      throw new Error(`Invalid MCP source domain: ${topicData.url}`)
    }

    return [
      {
        source: 'azure-docs',
        title: topicData.title,
        content: topicData.summary,
        url: topicData.url,
        timestamp: new Date(),
      },
    ]
  }

  /**
   * Fetch ALL content for a topic from MCP sources only
   */
  async fetchAllMCPContent(topic: string): Promise<MCPContent[]> {
    console.log(`[MCP] Starting MCP-only fetch for topic: ${topic}`)

    const allContent: MCPContent[] = []

    try {
      // Fetch from multiple MCP sources
      const learnContent = await this.fetchMicrosoftLearn(topic)
      const azureContent = await this.fetchAzureDocumentation(topic)

      allContent.push(...learnContent, ...azureContent)

      // Log audit trail
      this.auditLog.push({
        topic,
        sources: allContent.map(c => c.url),
        timestamp: new Date(),
        success: true,
      })

      console.log(`[MCP] Successfully fetched ${allContent.length} sources for ${topic}`)
      return allContent
    } catch (error) {
      console.error(`[MCP] Error fetching MCP content: ${error}`)

      this.auditLog.push({
        topic,
        sources: [],
        timestamp: new Date(),
        success: false,
      })

      throw error
    }
  }

  /**
   * Validate that all sources are from MCP domains
   */
  validateAllSources(sources: MCPContent[]): boolean {
    return sources.every(source => this.isValidMCPSource(source.url))
  }

  /**
   * Get audit log for compliance tracking
   */
  getAuditLog(): AuditEntry[] {
    return this.auditLog
  }

  /**
   * Format content for blog generation
   */
  formatContentForGeneration(sources: MCPContent[]): string {
    if (!this.validateAllSources(sources)) {
      throw new Error('One or more sources are not from MCP domains!')
    }

    return sources
      .map(
        (source, index) => `
[SOURCE ${index + 1}]
Title: ${source.title}
URL: ${source.url}
Source Type: ${source.source}
---
${source.content}
---
`
      )
      .join('\n\n')
  }
}

export default new MCPFetcher()
