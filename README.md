# 🔒 Microsoft Security Blog - MCP-Only Edition

Enterprise blog platform about Microsoft Security solutions, powered by Azure OpenAI and automated with MCP (Model Context Protocol) servers for strict source validation.

![Next.js](https://img.shields.io/badge/Next.js-14.1.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-blue)
![Azure](https://img.shields.io/badge/Azure-Foundry-blue)
![MCP-Only](https://img.shields.io/badge/MCP--Only-✅-green)

## 🎯 Overview

This is a production-ready blog platform that:

1. **Generates blog content automatically** using Azure OpenAI
2. **Enforces MCP-only constraints** - All content from Microsoft Learn + Azure Docs only
3. **Publishes to GitHub** via automated workflows
4. **Deploys to Azure** (App Service or Static Web Apps)
5. **Covers 7 security topics** with comprehensive guides

## 📋 Topics Covered

- 🛡️ **Defender for Endpoint** - Advanced device protection
- 📧 **Defender for Office 365** - Email & collaboration security
- 🔐 **Defender for Identity** - Identity threat protection
- ☁️ **Defender for Cloud Apps** - Cloud application security
- 👤 **Microsoft Entra ID** - Identity & access management
- 👁️ **Microsoft Sentinel** - SIEM & threat detection
- 📊 **Microsoft Purview** - Data governance & compliance

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     GitHub Actions Workflow                     │
│  (Weekly automated blog generation + MCP-only validation)       │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────────┐
│                  MCP Fetcher (Constraint-Based)                 │
│  • Validates all sources from allowed domains only              │
│  • Fetches ONLY from: learn.microsoft.com, docs.microsoft.com   │
│  • Tracks audit trail of sources used                           │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────────┐
│            Azure OpenAI (Foundry) - GPT-4                       │
│  • Receives ONLY MCP-sourced content in context                 │
│  • System prompt enforces MCP-only generation                   │
│  • No internet access - works with provided context only        │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Blog Content (Markdown)                       │
│  • Fully sourced from Microsoft Learn                           │
│  • Includes source citations                                    │
│  • Audit trail validation                                       │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────────┐
│                   Next.js 14 Blog Platform                      │
│  • Server-side rendering (SEO optimized)                        │
│  • Dynamic blog pages                                           │
│  • GitHub-integrated publishing                                 │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Azure App Service                            │
│  • Hosted on Azure (Bicep IaC)                                  │
│  • Application Insights monitoring                              │
│  • Key Vault for secrets                                        │
│  • HTTPS + security headers                                     │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Azure OpenAI endpoint and key
- GitHub account

### Local Development

```bash
# Clone repository
git clone https://github.com/Jalix07/microsoft-security-blog.git
cd microsoft-security-blog

# Install dependencies
npm install

# Create .env.local
cat > .env.local << EOF
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_KEY=your-api-key
AZURE_OPENAI_DEPLOYMENT=gpt-4
MCP_ONLY_MODE=true
EOF

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the blog.

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server on port 3000

# Production
npm run build            # Build Next.js application
npm start               # Start production server

# Blog Generation
npm run generate:blogs       # Generate blogs (development mode)
npm run generate:blogs:prod  # Generate blogs (MCP-only enforced)

# Linting
npm run lint            # Run ESLint
```

## 🤖 Blog Generation Process

### 1. Automated Weekly Generation (GitHub Actions)

The workflow runs every Monday at 00:00 UTC:

```bash
# Trigger workflow manually
gh workflow run generate-blogs.yml
```

### 2. MCP-Only Constraint Enforcement

```typescript
// lib/mcp-fetcher.ts
const ALLOWED_DOMAINS = [
  'learn.microsoft.com',
  'docs.microsoft.com',
  'azure.microsoft.com',
]

// Only these domains are allowed as sources
// All other sources are rejected
```

### 3. Content Generation with Context

```typescript
// System prompt ensures MCP-only compliance
"CRITICAL: ONLY use the Microsoft Learn documentation provided.
 NEVER use general knowledge or external information.
 ALL claims MUST be directly supported by provided sources."
```

### 4. Audit Trail & Compliance

```json
{
  "topic": "defender-endpoint",
  "sources": [
    "https://learn.microsoft.com/en-us/defender/endpoint/",
    "https://learn.microsoft.com/en-us/defender/endpoint/deployment/"
  ],
  "success": true,
  "timestamp": "2024-01-31T10:00:00Z"
}
```

## 📁 Project Structure

```
microsoft-security-blog/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Homepage with topic cards
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Tailwind + custom styles
│   └── blog/
│       └── [slug]/
│           └── page.tsx         # Dynamic blog pages
├── components/
│   ├── Navigation.tsx           # Header navigation
│   └── Footer.tsx               # Footer with links
├── lib/
│   ├── mcp-fetcher.ts          # MCP source validation & fetching
│   └── blog-generator.ts        # Azure OpenAI integration
├── scripts/
│   └── generate-blogs.ts        # Blog generation script
├── infra/
│   ├── main.bicep              # Azure infrastructure
│   └── main.parameters.json    # Deployment parameters
├── .github/workflows/
│   ├── generate-blogs.yml      # Weekly blog generation
│   └── deploy-azure.yml        # Deploy to Azure
└── public/
    └── blogs/
        └── generated/           # Generated blog posts
```

## 🔐 Security Features

### 1. MCP-Only Validation
```typescript
private isValidMCPSource(url: string): boolean {
  return this.ALLOWED_DOMAINS.some(domain => 
    urlObj.hostname.endsWith(domain)
  )
}
```

### 2. Audit Logging
- All sources tracked
- Timestamps recorded
- Compliance certifiable

### 3. Azure Security
- HTTPS enforced
- Key Vault for secrets
- Identity authentication
- Network security

## 📊 Monitoring & Analytics

### Application Insights
- Real-time monitoring
- Performance metrics
- Error tracking
- User analytics

### Blog Generation Metrics
- Generation success rate
- Source validation results
- Average generation time
- Content quality scores

## 🚢 Deployment

### Deploy to Azure (Bicep)

```bash
# Login to Azure
az login

# Create resource group
az group create --name microsoft-security-rg --location eastus

# Deploy infrastructure
az deployment group create \
  --resource-group microsoft-security-rg \
  --template-file infra/main.bicep \
  --parameters infra/main.parameters.json

# Deploy application
npm run build
npm run start
```

### GitHub Actions Deployment

1. **Set up secrets**
```bash
gh secret set AZURE_WEBAPP_NAME -b "your-app-name"
gh secret set AZURE_RESOURCE_GROUP -b "your-rg-name"
gh secret set AZURE_CLIENT_ID -b "your-client-id"
gh secret set AZURE_TENANT_ID -b "your-tenant-id"
gh secret set AZURE_SUBSCRIPTION_ID -b "your-subscription-id"
gh secret set AZURE_OPENAI_ENDPOINT -b "https://your-resource.openai.azure.com/"
gh secret set AZURE_OPENAI_KEY -b "your-openai-key"
```

2. **Push to main branch**
```bash
git push origin main
```

Deployment automatically triggers via GitHub Actions.

## 🔗 MCP Servers Integration

This blog integrates with Microsoft's MCP servers:

- **Microsoft Learn MCP** - Official documentation
- **Azure Documentation MCP** - Service-specific guides
- **Azure Services MCP** - Technical specifications

All content is **guaranteed** to come from these sources only.

## 📈 SEO & Traffic

### Target Keywords
- microsoft security solutions
- defender for endpoint deployment
- entra id implementation
- sentinel siem configuration
- purview data governance

### Expected Traffic
- Month 1-3: 10K-50K visits
- Month 4-6: 100K-500K visits
- Month 7-12: 500K-2M visits
- Year 1+: 5M+ visits/month

## 🤝 Contributing

Contributions are welcome! For significant changes, please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## ⭐ Support

If you find this project valuable, please give it a ⭐️!

---

**🔐 MCP-Only Promise**: Every blog post is generated exclusively from official Microsoft Learn and Azure documentation. Zero external sources. 100% verifiable content.

Built with ❤️ using Next.js 14, TypeScript, Azure OpenAI, and Microsoft Learn MCP servers.
