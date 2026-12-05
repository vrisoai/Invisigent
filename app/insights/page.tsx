import type { Metadata } from 'next';
import { FooterSection, InvisigentLogoSection } from '@/app/components';
import BlogCard from '@/app/components/BlogCard';
import Breadcrumb from '@/app/components/Breadcrumb';

const CANONICAL = 'https://invisigent.ai/insights';
const OG_IMAGE = 'https://invisigent.ai/og-image.png';

export const metadata: Metadata = {
  title: 'AI Infrastructure Insights & Field Notes',
  description: 'Field notes from Invisigent on enterprise AI infrastructure, AI agent systems, automation architecture, and practical AI strategy for growing businesses.',
  keywords: [
    'AI infrastructure insights',
    'enterprise AI blog',
    'AI automation tips',
    'small business AI strategy',
    'AI agent systems',
    'AI field notes',
    'AI mistakes to avoid',
    'AI growth tactics',
    'Invisigent blog',
    'AI tools for business',
    'multi-agent AI patterns',
    'AI implementation guide',
  ],
  authors: [{ name: 'Invisigent', url: 'https://invisigent.ai' }],
  creator: 'Invisigent',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Invisigent',
    title: 'AI Infrastructure Insights | Invisigent',
    description:
      'Thinking, patterns, and field notes on enterprise AI infrastructure, agent systems, and automation architecture.',
    url: CANONICAL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'AI Infrastructure Insights - Invisigent', type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@invisigent_ai',
    creator: '@invisigent_ai',
    title: 'AI Infrastructure Insights | Invisigent',
    description:
      'Thinking, patterns, and field notes on enterprise AI infrastructure, agent systems, and automation architecture.',
    images: [{ url: OG_IMAGE, alt: 'AI Infrastructure Insights - Invisigent' }],
  },
  other: {
    'geo.region': 'IN-RJ',
    'geo.placename': 'Jaipur, Rajasthan, India',
    'geo.position': '26.9124;75.7873',
    ICBM: '26.9124, 75.7873',
  },
};

const insightsBlogSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${CANONICAL}#blog`,
      url: CANONICAL,
      name: 'AI Infrastructure Insights',
      description:
        'Field notes, patterns, and thinking from Invisigent on enterprise AI infrastructure and automation.',
      inLanguage: 'en-US',
      publisher: { '@id': 'https://invisigent.ai/#organization' },
      isPartOf: { '@id': 'https://invisigent.ai/#website' },
      blogPost: [
        {
          '@type': 'BlogPosting',
          headline: 'AI Agent Memory: How It Works and Why Your Agents Need to Dream',
          url: 'https://invisigent.ai/insights/ai-agent-memory',
          datePublished: '2026-12-06',
          image: 'https://invisigent.ai/blog-ai-agent-memory.svg',
        },
        {
          '@type': 'BlogPosting',
          headline: 'LLM Inference, Explained: Why Your Model Is Slow and How to Fix It',
          url: 'https://invisigent.ai/insights/llm-inference-optimization',
          datePublished: '2026-11-09',
          image: 'https://invisigent.ai/blog-llm-inference-optimization.svg',
        },
        {
          '@type': 'BlogPosting',
          headline: 'Anthropic Scion: Why AI Agents Outgrew Git and What Replaced It',
          url: 'https://invisigent.ai/insights/anthropic-scion-source-control',
          datePublished: '2026-10-24',
          image: 'https://invisigent.ai/blog-anthropic-scion-source-control.png',
        },
        {
          '@type': 'BlogPosting',
          headline:
            'Proxy for AI Agents: Network Proxies, LLM Gateways, and MCP Gateways Explained',
          url: 'https://invisigent.ai/insights/proxy-for-ai-agents',
          datePublished: '2026-10-24',
          image: 'https://invisigent.ai/blog-proxy-for-ai-agents.png',
        },
        {
          '@type': 'BlogPosting',
          headline:
            'AI Agent Harness: What It Is, How It Works, and Why It Matters for Production AI',
          url: 'https://invisigent.ai/insights/ai-agent-harness',
          datePublished: '2026-09-20',
          image: 'https://invisigent.ai/blog-ai-agent-harness.png',
        },
        {
          '@type': 'BlogPosting',
          headline:
            'Loop Engineering: How Reusing the Same Neural Layers Could Change AI Scaling',
          url: 'https://invisigent.ai/insights/loop-engineering',
          datePublished: '2026-09-20',
          image: 'https://invisigent.ai/blog-loop-engineering.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'Self-Healing AI Agents: When Agents Learn to Fix Themselves',
          url: 'https://invisigent.ai/insights/self-healing-ai-agents',
          datePublished: '2026-08-30',
          image: 'https://invisigent.ai/blog-self-healing-ai-agents.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'How Production AI Teams Prevent Hallucinations, Control Costs, and Debug AI Systems With Observability',
          url: 'https://invisigent.ai/insights/ai-observability-for-production-ai-teams',
          datePublished: '2026-07-07',
          image: 'https://invisigent.ai/blog-ai-observability-production-teams.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'n8n AI Automation Tutorial: Complete Workflow Setup Guide (2026)',
          url: 'https://invisigent.ai/insights/n8n-ai-automation-tutorial',
          datePublished: '2026-06-14',
          image: 'https://invisigent.ai/blog-n8n-ai-automation-tutorial.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'The Problem: When Your AI Model Hallucinates in Production',
          url: 'https://invisigent.ai/insights/ai-hallucination-fix-infrastructure',
          datePublished: '2026-06-07',
          image: 'https://invisigent.ai/blog-ai-hallucination-fix.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'Why Mid-Market Companies Lose Revenue to Slow Internal Operations And How AI Infrastructure Fixes It Permanently',
          url: 'https://invisigent.ai/insights/why-your-business-is-losing-customers-while-you-sleep',
          datePublished: '2026-04-23',
          image: 'https://invisigent.ai/blog-losing-customers-while-you-sleep.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'The Real Reason AI Infrastructure Projects Fail And It Has Nothing to Do With the Technology',
          url: 'https://invisigent.ai/insights/the-real-reason-ai-tools-dont-work-for-most-small-businesses',
          datePublished: '2026-04-23',
          image: 'https://invisigent.ai/blog-ai-tools-dont-work-small-businesses.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'How Mid-Market Companies Build Operational Leverage Against Larger Competitors Using AI Infrastructure',
          url: 'https://invisigent.ai/insights/how-a-2-person-team-can-compete-with-a-20-person-company-using-ai',
          datePublished: '2026-04-23',
          image: 'https://invisigent.ai/blog-2-person-team-compete-with-ai.png',
        },
        {
          '@type': 'BlogPosting',
          headline: '7 AI Infrastructure Mistakes That Burn Budget And How Mid-Market Organizations Avoid Them',
          url: 'https://invisigent.ai/insights/7-ai-implementation-mistakes-that-burn-budget-and-how-to-avoid-them',
          datePublished: '2026-05-04',
          image: 'https://invisigent.ai/blog-ai-implementation-mistakes.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'Why Enterprise AI Accuracy Is an Infrastructure Problem Not a Model Problem',
          url: 'https://invisigent.ai/insights/why-enterprise-ai-accuracy-is-an-infrastructure-problem',
          datePublished: '2026-05-12',
          image: 'https://invisigent.ai/blog-ai-accuracy-infrastructure.png',
        },
        {
          '@type': 'BlogPosting',
          headline: 'AI Infrastructure for Businesses in 2026',
          url: 'https://invisigent.ai/insights/ai-infrastructure-for-businesses-in-2026',
          datePublished: '2026-05-27',
          image: 'https://invisigent.ai/blog-ai-infrastructure-2026.png',
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://invisigent.ai' },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: CANONICAL },
      ],
    },
  ],
};

export default function InsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(insightsBlogSchema) }}
      />
      <Breadcrumb items={[{ label: 'Insights' }]} />
      <main
        style={{
          minHeight: '70vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem) clamp(3rem, 6vw, 5rem)',
        }}
      >
        {/* Page header */}
        <div
          style={{
            textAlign: 'center',
            maxWidth: '48rem',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
          }}
        >
          <p
            className="font-mono"
            style={{
              fontSize: '0.625rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--color-text-tertiary)',
              marginBottom: '1.5rem',
            }}
          >
            [ SYSTEM LOGS ]
          </p>

          <h1
            className="font-serif gradient-text"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: '1.25rem',
            }}
          >
            AI Infrastructure Insights
          </h1>

          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.65,
            }}
          >
            Field notes, patterns, and thinking from the teams building real AI infrastructure.
          </p>
        </div>

        {/* Blog card grid */}
        <div
          style={{
            width: '100%',
            maxWidth: '72rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 22rem), 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
          }}
        >
          <BlogCard
            imageSrc="/blog-ai-agent-memory.svg"
            imageAlt="AI agent memory diagram: transcripts, notes, wiki pages and a small always-loaded memory file, with an offline dreaming loop that verifies, consolidates, promotes and prunes memory between sessions"
            category="AI Engineering"
            readTime="13 min read"
            heading="AI Agent Memory: How It Works and Why Your Agents Need to Dream"
            excerpt="Most agents forget everything overnight, and the ones that take notes end up trusting stale ones. How AI agent memory works, the four types of memory an agent needs, what is worth saving, and the overnight dreaming job that keeps it accurate."
            author="Invisigent Research"
            href="/insights/ai-agent-memory"
          />
          <BlogCard
            imageSrc="/blog-llm-inference-optimization.svg"
            imageAlt="LLM inference pipeline: a compute-bound prefill pass fills a paged KV cache, then memory-bound decode steps generate tokens, sped up by continuous batching and speculative decoding"
            category="AI Engineering"
            readTime="13 min read"
            heading="LLM Inference, Explained: Why Your Model Is Slow and How to Fix It"
            excerpt="Your GPU is probably not short on compute. It is waiting on memory. A practical walk through prefill and decode, the KV cache, continuous batching, PagedAttention, quantization and speculative decoding, and the order we would apply them in."
            author="Invisigent Research"
            href="/insights/llm-inference-optimization"
          />
          <BlogCard
            imageSrc="/blog-anthropic-scion-source-control.svg"
            imageAlt="Anthropic Scion architecture: thin scn clients fetch trees and blobs on demand through scion-daemon, scion-cache, and scion-server backed by Spanner and blob storage"
            category="AI Engineering"
            readTime="14 min read"
            heading="Anthropic Scion: Why AI Agents Outgrew Git and What Replaced It"
            excerpt="Merges jumped from 2,500 to 30,000 a day and Git became the bottleneck. How Anthropic built Scion — thin clients, server-side merges, Spanner-backed changesets — with seven engineers and Claude in five months, and what every team can learn from it."
            author="Invisigent Research"
            href="/insights/anthropic-scion-source-control"
          />
          <BlogCard
            imageSrc="/blog-proxy-for-ai-agents.svg"
            imageAlt="Proxy for AI agents architecture: an AI agent routes traffic through a network proxy, LLM gateway, and MCP tool gateway, with a policy check enforcing limits"
            category="AI Agents"
            readTime="15 min read"
            heading="Proxy for AI Agents: Network Proxies, LLM Gateways, and MCP Gateways Explained"
            excerpt="The agent decides. The gateway enforces. How network proxies, LLM gateways, and MCP tool gateways control what AI agents can reach — and what stops an agent from issuing a $90 refund when its limit is $50."
            author="Invisigent Research"
            href="/insights/proxy-for-ai-agents"
          />
          <BlogCard
            imageSrc="/blog-ai-agent-harness.svg"
            imageAlt="AI agent harness architecture showing the reason-act-observe loop, model-plus-harness framing, and infrastructure-sandbox-harness-runtime-model stack"
            category="AI Agents"
            readTime="20 min read"
            heading="AI Agent Harness: What It Is, How It Works, and Why It Matters for Production AI"
            excerpt="Agent = Model + Harness. Why tools, context, memory, permissions, feedback, and observability — not just the model — determine whether a production agent can turn reasoning into controlled action."
            author="Invisigent Research"
            href="/insights/ai-agent-harness"
          />
          <BlogCard
            imageSrc="/blog-loop-engineering.svg"
            imageAlt="Loop engineering diagram comparing conventional Transformer depth with weight-tied looped blocks and two scaling knobs: parameter scale and computational depth"
            category="AI Architecture"
            readTime="16 min read"
            heading="Loop Engineering: How Reusing the Same Neural Layers Could Change AI Scaling"
            excerpt="Instead of adding more layers, reuse the ones you already have. How looped Transformers, recurrent depth, and weight-tied computation change the trade-off between parameters and computational depth — and what reports about GPT-6 Astra actually confirm."
            author="Invisigent Research"
            href="/insights/loop-engineering"
          />
          <BlogCard
            imageSrc="/blog-self-healing-ai-agents.svg"
            imageAlt="Self-healing AI agent architecture showing the detect, diagnose, isolate, repair and learn loop feeding a human approval gate that reviews the proposed prompt diff"
            category="AI Agents"
            readTime="11 min read"
            heading="Self-Healing AI Agents: When Agents Learn to Fix Themselves"
            excerpt="Deploy, discover, diagnose, patch, repeat. Self-healing agents automate the grinding analysis half of that loop — reading thousands of traces to find the root cause — while a human still approves what ships."
            author="Invisigent Research"
            href="/insights/self-healing-ai-agents"
          />
          <BlogCard
            imageSrc="/blog-ai-observability-production-teams.svg"
            imageAlt="AI observability architecture showing instrumentation, storage and processing, dashboards, and alerting layers for production AI systems"
            category="AI Observability"
            readTime="17 min read"
            heading="How Production AI Teams Prevent Hallucinations, Control Costs, and Debug AI Systems With Observability"
            excerpt="AI observability has quietly become one of the most important parts of building a reliable AI product. Why engineering teams are investing in it, and how to build an observability stack that actually scales with you."
            author="Invisigent Research"
            href="/insights/ai-observability-for-production-ai-teams"
          />
          <BlogCard
            imageSrc="/blog-n8n-ai-automation-tutorial.svg"
            imageAlt="n8n AI automation workflow diagram showing trigger, AI agent, LangChain nodes, cost comparison, and MCP integration for 2026"
            category="AI Automation"
            readTime="18 min read"
            heading="n8n AI Automation Tutorial: Complete Workflow Setup Guide (2026)"
            excerpt="From Docker self-hosting to production AI agents — n8n 2.0, LangChain nodes, MCP integration, and DPDP-compliant setup for Indian startups. Includes cost comparison vs Zapier and Make."
            author="Invisigent Research"
            href="/insights/n8n-ai-automation-tutorial"
          />
          <BlogCard
            imageSrc="/blog-ai-hallucination-fix.svg"
            imageAlt="AI hallucination detection infrastructure dashboard showing monitoring pipeline with confidence scoring and source attribution layers"
            category="AI Infrastructure"
            readTime="14 min read"
            heading="The Problem: When Your AI Model Hallucinates in Production"
            excerpt="80% of hallucination issues stem from infrastructure-level failures, not model limitations. Here are 7 infrastructure fixes that reduce hallucination rates by 60-80% without changing your underlying model."
            author="Invisigent Research"
            href="/insights/ai-hallucination-fix-infrastructure"
          />
          <BlogCard
            imageSrc="/blog-ai-infrastructure-2026.svg"
            imageAlt="Six-layer AI infrastructure stack for businesses in 2026 showing data, compute, storage, networking, workflows and governance"
            category="AI Infrastructure"
            readTime="11 min read"
            heading="AI Infrastructure for Businesses in 2026"
            excerpt="It is no longer about buying cloud credits or plugging in a new tool. The businesses that win in 2026 will build the strongest infrastructure around data, compute, security, and operational design."
            author="Invisigent Research"
            href="/insights/ai-infrastructure-for-businesses-in-2026"
          />
          <BlogCard
            imageSrc="/blog-ai-accuracy-infrastructure.svg"
            imageAlt="Four-layer AI accuracy infrastructure stack showing retrieval architecture, data quality, guardrail design, and observability side by side with a degrading accuracy panel"
            category="AI Infrastructure"
            readTime="12 min read"
            heading="Why Enterprise AI Accuracy Is an Infrastructure Problem Not a Model Problem"
            excerpt="Most organizations debugging AI accuracy problems are looking in the wrong place. They audit the model, adjust the prompt, switch providers. The accuracy problem persists because it was never a model problem."
            author="Invisigent Research"
            href="/insights/why-enterprise-ai-accuracy-is-an-infrastructure-problem"
          />
          <BlogCard
            imageSrc="/blog-ai-implementation-mistakes.svg"
            imageAlt="Executive reviewing AI infrastructure architecture with highlighted failure points and budget burn indicators across seven decision layers"
            category="AI Infrastructure"
            readTime="10 min read"
            heading="7 AI Infrastructure Mistakes That Burn Budget And How Mid-Market Organizations Avoid Them"
            excerpt="Most AI budget failures trace back to seven structural mistakes made before a single line of code is written. The organizations that avoid them share one thing in common: they build infrastructure before they build features."
            author="Invisigent Research"
            href="/insights/7-ai-implementation-mistakes-that-burn-budget-and-how-to-avoid-them"
          />
          <BlogCard
            imageSrc="/blog-losing-customers-while-you-sleep.png"
            imageAlt="Mid-market operations dashboard showing slow internal workflows and revenue leakage points across departments"
            category="AI Infrastructure"
            readTime="10 min read"
            heading="Why Mid-Market Companies Lose Revenue to Slow Internal Operations And How AI Infrastructure Fixes It Permanently"
            excerpt="Slow internal operations are a structural tax on revenue. Most mid-market companies feel it but can't locate it. AI infrastructure doesn't speed up broken processes it rebuilds the layer beneath them."
            author="Invisigent Research"
            href="/insights/why-your-business-is-losing-customers-while-you-sleep"
          />
          <BlogCard
            imageSrc="/blog-ai-tools-dont-work-small-businesses.png"
            imageAlt="Architecture diagram showing the gap between AI tool adoption and AI infrastructure processes feeding tools with no underlying system"
            category="AI Infrastructure"
            readTime="9 min read"
            heading="The Real Reason AI Infrastructure Projects Fail And It Has Nothing to Do With the Technology"
            excerpt="Most AI projects fail in the first 90 days not because the model was wrong, but because the process feeding it was never mapped. The failure is always upstream of the tool."
            author="Invisigent Research"
            href="/insights/the-real-reason-ai-tools-dont-work-for-most-small-businesses"
          />
          <BlogCard
            imageSrc="/blog-2-person-team-compete-with-ai.png"
            imageAlt="Mid-market operations team running AI-orchestrated workflows competing with enterprise headcount through structured infrastructure"
            category="AI Infrastructure"
            readTime="9 min read"
            heading="How Mid-Market Companies Build Operational Leverage Against Larger Competitors Using AI Infrastructure"
            excerpt="Larger competitors don't win because they have better people. They win because they have systems that compound. AI infrastructure gives mid-market companies the same structural advantage without the headcount."
            author="Invisigent Research"
            href="/insights/how-a-2-person-team-can-compete-with-a-20-person-company-using-ai"
          />
        </div>
      </main>

      <InvisigentLogoSection />
      <FooterSection />
    </>
  );
}
