import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FooterSection, InvisigentLogoSection } from '@/app/components';
import Breadcrumb from '@/app/components/Breadcrumb';

const SLUG = 'ai-agent-memory';
const CANONICAL = `https://invisigent.ai/insights/${SLUG}`;
const OG_IMAGE = 'https://invisigent.ai/blog-ai-agent-memory.png';
const PUBLISHED = '2026-12-06T10:00:00.000Z';
const TITLE = 'AI Agent Memory: How It Works and Why Your Agents Need to Dream';
const SOCIAL_TITLE = 'AI Agent Memory: How It Works and Why Agents Need to Dream';
const DESCRIPTION =
  'A practical guide to AI agent memory. Short-term vs long-term memory, the four types of memory an agent needs, what is worth storing, and why agents need an offline dreaming pass to check, merge and prune what they learn.';
const IMAGE_ALT =
  'AI agent memory diagram: transcripts, notes, wiki pages and a small always-loaded memory file, with an offline dreaming loop that verifies, consolidates, promotes and prunes memory between sessions';

export const metadata: Metadata = {
  title: 'AI Agent Memory: Why Agents Need to Dream',
  description:
    'How AI agent memory works: short-term vs long-term memory, the four memory types, what to store, and why agents need an offline dreaming pass.',
  keywords: [
    'AI agent memory',
    'agent memory',
    'how AI agent memory works',
    'long-term memory for AI agents',
    'short-term vs long-term memory AI agents',
    'types of memory in AI agents',
    'LLM agent memory',
    'agent memory architecture',
    'persistent memory for AI agents',
    'stateful AI agents',
    'memory consolidation',
    'sleep-time compute',
    'agent dreaming',
    'AI agents that learn from experience',
    'agent knowledge base',
    'agent wiki',
    'context engineering',
    'MEMORY.md',
    'episodic memory AI agents',
    'semantic memory AI agents',
    'AI agent development',
    'Invisigent AI consulting',
  ],
  authors: [{ name: 'Invisigent Research', url: 'https://invisigent.ai' }],
  creator: 'Invisigent',
  publisher: 'Invisigent',
  category: 'AI Engineering',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-US': CANONICAL,
      'en-GB': CANONICAL,
      'en-AU': CANONICAL,
      'en-IN': CANONICAL,
    },
  },
  openGraph: {
    type: 'article',
    locale: 'en_US',
    siteName: 'Invisigent',
    title: SOCIAL_TITLE,
    description:
      'Most AI agents forget everything overnight, and the ones that take notes end up trusting stale ones. How to build agent memory that stays accurate over time.',
    url: CANONICAL,
    publishedTime: PUBLISHED,
    modifiedTime: PUBLISHED,
    authors: ['https://invisigent.ai'],
    section: 'AI Engineering',
    tags: ['AI agents', 'agent memory', 'long-term memory', 'context engineering', 'LLM'],
    images: [{ url: OG_IMAGE, width: 1200, height: 675, alt: IMAGE_ALT, type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@invisigent_ai',
    creator: '@invisigent_ai',
    title: SOCIAL_TITLE,
    description:
      'Your agent takes notes. Some of them are wrong, and it trusts them anyway. A plain guide to AI agent memory and the overnight job that keeps it honest.',
    images: [{ url: OG_IMAGE, alt: IMAGE_ALT }],
  },
  other: {
    'geo.region': 'IN-RJ',
    'geo.placename': 'Jaipur, Rajasthan, India',
    'geo.position': '26.9124;75.7873',
    ICBM: '26.9124, 75.7873',
    'og:locale:alternate': 'en_GB,en_AU,en_IN',
    'article:published_time': PUBLISHED,
    'article:modified_time': PUBLISHED,
    'article:author': 'https://invisigent.ai',
    'article:section': 'AI Engineering',
    'article:tag': 'AI agents,agent memory,long-term memory,context engineering,LLM',
    'revisit-after': '7 days',
    rating: 'general',
    language: 'en',
    coverage: 'Worldwide',
    distribution: 'global',
    target: 'all',
    audience: 'AI engineers, agent builders, CTOs, engineering leaders',
    'DC.coverage': 'United States, United Kingdom, Australia, India',
    'DC.language': 'en',
    'DC.subject':
      'AI agent memory, long-term memory for AI agents, memory consolidation, agent dreaming, knowledge wikis',
    'DC.publisher': 'Invisigent',
    'theme-color': '#0d0d0d',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${CANONICAL}#article`,
  headline: TITLE,
  description: DESCRIPTION,
  image: {
    '@type': 'ImageObject',
    url: OG_IMAGE,
    width: 1200,
    height: 675,
    caption: IMAGE_ALT,
  },
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  wordCount: 3200,
  timeRequired: 'PT13M',
  author: { '@type': 'Organization', name: 'Invisigent Research', url: 'https://invisigent.ai' },
  publisher: {
    '@type': 'Organization',
    name: 'Invisigent',
    url: 'https://invisigent.ai',
    logo: { '@type': 'ImageObject', url: 'https://invisigent.ai/logo.png' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      addressCountry: 'IN',
    },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': CANONICAL },
  articleSection: 'AI Engineering',
  articleBody:
    'A practical guide to AI agent memory. Explains what agent memory is, how short-term and long-term memory differ, the four types of memory an agent needs (transcripts, notes, wiki pages and an always-loaded memory file), why every saved memory is a prediction that needs testing, what an agent should and should not remember, how to steer memory writes, and why agents need an offline dreaming pass that checks notes against transcripts, builds and repairs knowledge wikis, and keeps the always-loaded file small.',
  keywords:
    'AI agent memory, long-term memory for AI agents, short-term vs long-term memory, types of agent memory, memory consolidation, agent dreaming, knowledge wiki',
  inLanguage: 'en',
  isPartOf: {
    '@type': 'Blog',
    '@id': 'https://invisigent.ai/insights#blog',
    name: 'AI Infrastructure Insights',
    publisher: { '@type': 'Organization', name: 'Invisigent' },
  },
  about: [
    { '@type': 'Thing', name: 'AI agent memory' },
    { '@type': 'Thing', name: 'Long-term memory' },
    { '@type': 'Thing', name: 'Memory consolidation' },
    { '@type': 'Thing', name: 'Context engineering' },
  ],
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', 'blockquote'] },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://invisigent.ai' },
    { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://invisigent.ai/insights' },
    { '@type': 'ListItem', position: 3, name: TITLE, item: CANONICAL },
  ],
};

const FAQS = [
  {
    q: 'What is AI agent memory?',
    a: 'AI agent memory is what an agent learns from doing work, kept somewhere it can read again in a later session. That could be a user preference, a rule it tested, or a decision and the reason behind it. It is separate from what the model learned in training, and separate from what it holds inside one conversation.',
  },
  {
    q: 'How do AI agents remember things between sessions?',
    a: 'They write to storage outside the model. Usually that means a folder of text files, a database, or a searchable log of past sessions. At the start of a new session the agent loads a small summary file and looks up the rest when it needs it. The model itself does not change.',
  },
  {
    q: 'What is the difference between short-term and long-term memory in AI agents?',
    a: 'Short-term memory is the context window. It holds the current conversation and disappears when the session ends. Long-term memory lives outside the model in files or a database and carries over to future sessions. A bigger context window gives you more short-term memory. It does not give you any long-term memory.',
  },
  {
    q: 'What are the types of memory in AI agents?',
    a: 'In practice we use four. Transcripts are the raw log of every session. Notes are things the agent chose to write down, such as tested rules and decisions. Wiki pages are structured knowledge built from many notes and documents. The always-loaded memory file is a short index the agent sees at the start of every session.',
  },
  {
    q: 'What does it mean for an AI agent to dream?',
    a: 'Dreaming is a job that runs between sessions, usually overnight. It reads the logs of what the agent actually did, compares them with the notes the agent wrote, fixes or deletes the wrong ones, merges duplicates, updates wiki pages, and decides what belongs in the always-loaded file. The name comes from how sleep helps people turn the day into long-term memory.',
  },
  {
    q: 'What should an AI agent store in memory?',
    a: 'Anything it cannot simply look up again. Tested rules, plans, user preferences, decisions with their reasons, and known traps are worth keeping. File contents, screen state, and records that already live in another system are not. They go stale and waste space.',
  },
  {
    q: 'Should I tell my agent exactly what to remember?',
    a: 'With a strong current model, usually not. Explain what memory is for and let the model decide. Strict rules like "only record failures" tend to throw away the good stuff. Smaller or older models are different. They do better with explicit steps, such as reading memory before starting and testing a theory before saving it.',
  },
  {
    q: 'Is a knowledge wiki better than search for AI agents?',
    a: 'Use both. Search over raw logs and documents is the dependable base. A wiki the agent maintains helps most on questions that need several documents or some judgement, and it can cut the tokens spent per question. For simple lookups it adds little, and it costs compute to keep up to date.',
  },
  {
    q: 'How do I stop agent memory from going stale?',
    a: 'Schedule a consolidation job and give it priorities. Check fast-changing facts first, and focus on the memories agents actually read. Ask the agent to record how each rule was verified, so the job and future sessions know how far to trust it. Delete anything that cannot be confirmed.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const h2Style = {
  fontSize: 'clamp(1.125rem, 2.5vw, 1.4rem)',
  fontWeight: 700,
  color: 'var(--color-text-primary)',
  marginBottom: '-0.25rem',
} as const;

const h3Style = {
  fontSize: 'clamp(1.05rem, 2.2vw, 1.2rem)',
  fontWeight: 700,
  color: 'var(--color-text-primary)',
  marginBottom: '-0.5rem',
} as const;

const bodyStyle = {
  fontSize: 'clamp(0.9375rem, 1.8vw, 1.0625rem)',
  lineHeight: 1.8,
  color: 'var(--color-text-secondary)',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '1.5rem',
};

const codeBlockStyle = {
  margin: '0.25rem 0',
  background: 'var(--color-bg-card)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '0.75rem',
  padding: 'clamp(1.25rem, 3vw, 1.75rem)',
  overflowX: 'auto' as const,
  fontSize: 'clamp(0.6875rem, 1.4vw, 0.8125rem)',
  lineHeight: 1.7,
  color: 'var(--color-text-secondary)',
  whiteSpace: 'pre' as const,
};

const listStyle = {
  margin: 0,
  paddingLeft: '1.25rem',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '0.6rem',
};

const cellStyle = {
  padding: '0.75rem 0.9rem',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
  textAlign: 'left' as const,
  verticalAlign: 'top' as const,
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse' as const,
  fontSize: 'clamp(0.8125rem, 1.6vw, 0.9375rem)',
  lineHeight: 1.55,
};

const linkStyle = { color: 'var(--color-link)', textDecoration: 'underline' };

const strong = { color: 'var(--color-text-primary)' };

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      style={{
        margin: '0.5rem 0',
        padding: '1.25rem 1.5rem',
        background: 'rgba(251,191,36,0.04)',
        borderLeft: '3px solid var(--color-trust-amber)',
        borderRadius: '0 0.5rem 0.5rem 0',
      }}
    >
      <p
        className="font-serif"
        style={{
          fontSize: 'clamp(1rem, 2vw, 1.175rem)',
          fontStyle: 'italic',
          color: 'var(--color-text-primary)',
          margin: 0,
          lineHeight: 1.6,
        }}
      >
        {children}
      </p>
    </blockquote>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={tableStyle}>
        <thead>
          <tr style={{ color: 'var(--color-text-primary)' }}>
            {head.map((h) => (
              <th key={h} style={cellStyle}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <td style={{ ...cellStyle, ...strong, fontWeight: 600 }}>{first}</td>
              {rest.map((cell, i) => (
                <td key={i} style={cellStyle}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SHORT_VS_LONG = [
  ['Where it lives', 'The context window', 'Files, a database, a search index'],
  ['How long it lasts', 'Until the session ends', 'Across sessions, weeks, months'],
  ['How it fails', 'Runs out of room', 'Fills up with stale or wrong notes'],
  ['What fixes it', 'Compaction, a bigger window', 'Curation and a consolidation job'],
];

const LAYERS = [
  ['Always-loaded file', 'Seen at the start of every session', 'Current goals, key preferences, an index of everything else', 'Tiny'],
  ['Wiki pages', 'Opened when needed', 'One page per customer, system or topic, linked together', 'Medium'],
  ['Notes', 'Opened when needed', 'Tested rules, decisions and their reasons, known traps', 'Medium'],
  ['Transcripts', 'Searched when needed', 'The raw log of every message, tool call and result', 'Huge'],
];

const TRADEOFFS = [
  [
    'When to write',
    'Notes written mid-task catch what felt important, but they pull focus from the task.',
    'Write a little during the task. Do the heavy work overnight.',
  ],
  [
    'Keeping it true',
    'Some rules are wrong from day one. Others were right once and drifted.',
    'Record how each rule was checked. Recheck fast-changing facts first.',
  ],
  [
    'Wiki or search',
    'Wikis help with multi-document questions, but they cost compute and can bloat.',
    'Search is the base. Add a wiki where questions need synthesis.',
  ],
  [
    'Always-loaded file',
    'Every line costs tokens on every run, and one wrong line spreads everywhere.',
    'Keep it an index with links. Push detail down a level.',
  ],
  [
    'Parallel agents',
    'Several agents editing one shared file overwrite each other.',
    'One page per entity, plus a shared log for coordination.',
  ],
];

export default function BlogPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Breadcrumb items={[{ label: 'Insights', href: '/insights' }, { label: TITLE }]} />
      <main style={{ background: 'var(--color-bg-primary)', minHeight: '100vh' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '21/9',
            maxHeight: '520px',
            overflow: 'hidden',
          }}
        >
          <Image
            src="/blog-ai-agent-memory.svg"
            alt={IMAGE_ALT}
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 50%' }}
            priority
            unoptimized
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to bottom, rgba(18,18,18,0) 40%, rgba(18,18,18,0.85) 100%)',
            }}
            aria-hidden
          />
        </div>

        <article
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            padding: 'clamp(2.5rem, 6vw, 4rem) clamp(1.25rem, 5vw, 2rem)',
          }}
        >
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}
          >
            <span
              className="font-mono"
              style={{
                fontSize: '0.625rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-trust-amber)',
                background: 'rgba(251,191,36,0.08)',
                border: '1px solid rgba(251,191,36,0.2)',
                borderRadius: '0.25rem',
                padding: '0.2rem 0.55rem',
              }}
            >
              AI Engineering
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: '0.625rem',
                letterSpacing: '0.12em',
                color: 'var(--color-text-tertiary)',
              }}
            >
              13 min read
            </span>
          </div>

          <h1
            className="font-serif"
            style={{
              fontSize: 'clamp(1.75rem, 4.5vw, 2.75rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--color-text-primary)',
              marginBottom: '1rem',
            }}
          >
            AI Agent Memory: How It Works and Why Your Agents Need to Dream
          </h1>

          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              lineHeight: 1.7,
              color: 'var(--color-text-secondary)',
              fontStyle: 'italic',
              marginBottom: '2rem',
            }}
          >
            Getting an agent to take notes is easy. Knowing which of those notes are still true
            is the hard part.
          </p>

          <div
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, rgba(251,191,36,0.3), transparent)',
              marginBottom: '2rem',
            }}
            aria-hidden
          />

          <div className="font-serif" style={bodyStyle}>
            <div
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid rgba(251,191,36,0.15)',
                borderRadius: '0.75rem',
                padding: 'clamp(1.25rem, 3vw, 1.75rem)',
              }}
            >
              <p
                className="font-mono"
                style={{
                  fontSize: '0.625rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--color-trust-amber)',
                  margin: '0 0 0.85rem',
                }}
              >
                Quick Answer
              </p>
              <p style={{ margin: 0 }}>
                AI agent memory is anything an agent learns on the job and keeps for later
                sessions. The setups that work use four layers. Raw session logs sit at the
                bottom, then notes and tested rules, then wiki pages, and on top a short file the
                agent reads at the start of every session. The agent should only save what it
                can&apos;t look up again. Between sessions, a separate job reads the logs, fixes
                wrong notes, merges duplicates and trims the top file. We call that job dreaming.
                Without it, a memory folder slowly fills with confident mistakes.
              </p>
            </div>

            <p>
              Almost every team we work with hits the same wall. The agent does good work on
              Monday. On Tuesday it asks the same questions again, makes the same mistake again,
              and needs the house rules explained from scratch. It has no{' '}
              <strong style={strong}>AI agent memory</strong> worth the name.
            </p>
            <p>
              The obvious fix is to let it write things down. That works for about a week. Then
              the memory folder has a few hundred files, half of them out of date and a handful
              just plain wrong. And the agent believes every one of them. You started with
              amnesia and ended up with false memories. Honestly, I think the second problem is
              worse, because nobody notices it until something breaks.
            </p>
            <p>
              People have a second step that agents usually don&apos;t. We take in a lot during
              the day, and then, mostly while we sleep, the brain sorts it. Some of it becomes
              long-term knowledge and gets tied to what we already know. The rest fades. Agents
              need that sorting step too. This guide covers how agent memory works, what to save,
              and how to build the overnight job that keeps it accurate.
            </p>

            <h2 className="font-serif" style={{ ...h2Style, marginTop: '0.5rem' }}>
              What is AI agent memory?
            </h2>

            <p>
              We use a narrow definition, because the word gets stretched to cover almost
              anything. Agent memory is knowledge an agent picks up from working with a user or
              doing a task, saved somewhere it can read back in a later session.
            </p>
            <p>So a few things that often get called memory don&apos;t count here.</p>
            <ul style={listStyle}>
              <li>
                Training. Changing the model&apos;s weights is a different tool, with a different
                cost and a much slower cycle.
              </li>
              <li>
                Learning inside one conversation. The model can pick things up as you talk, but it
                all disappears when the chat ends.
              </li>
              <li>
                Compaction. Summarising older messages to free up room in a long task is useful
                housekeeping. It still only lasts for that one task.
              </li>
            </ul>

            <h2 className="font-serif" style={h2Style}>
              Short-term vs long-term memory in AI agents
            </h2>

            <p>
              The context window is an agent&apos;s short-term memory. Everything outside the
              model that survives to the next session is long-term memory. They break in
              completely different ways, which is why buying a bigger context window doesn&apos;t
              fix a forgetful agent.
            </p>

            <DataTable head={['', 'Short-term memory', 'Long-term memory']} rows={SHORT_VS_LONG} />

            <p>
              The rest of this post is about long-term memory. That&apos;s where most agents are
              weak, and it&apos;s where a small amount of design pays off the most.
            </p>

            <h2 className="font-serif" style={h2Style}>
              The four types of AI agent memory
            </h2>

            <p>
              Every agent memory setup we&apos;ve seen hold up in production ends up with roughly
              the same shape. Each layer is smaller and more refined than the one under it.
            </p>

            <DataTable head={['Layer', 'How it is used', 'What goes in it', 'Size']} rows={LAYERS} />

            <p>
              <strong style={strong}>Transcripts</strong> are the ground truth. They&apos;re a
              searchable log of every message, tool call and result. You almost never load one
              whole, but every other layer should be checkable against them. If you keep only one
              layer, keep this one.
            </p>
            <p>
              <strong style={strong}>Notes</strong> are what the agent decides to write down while
              it works. A rule it tested. A decision and why it made it. A trap it fell into. In
              memory research terms this is closest to episodic memory, a record of specific
              experiences.
            </p>
            <p>
              <strong style={strong}>Wiki pages</strong> are built from many notes and documents.
              Think one page per customer, per system, per process, all linked together. This is
              the agent&apos;s semantic memory, general knowledge with the specific episodes
              boiled off.
            </p>
            <p>
              <strong style={strong}>The always-loaded file</strong> is the one thing the agent
              sees at the start of every session. It&apos;s often called MEMORY.md. It should look
              like a dashboard, with the current goal, the few rules that always apply, and links
              to everything else.
            </p>

            <h2 className="font-serif" style={h2Style}>
              Every memory is a prediction
            </h2>

            <p>
              This idea changed how we build these systems. When an agent writes down a rule,
              it&apos;s betting that the same situation will come up again and the rule will still
              hold. That makes a memory a prediction about the future.
            </p>

            <Quote>An untested note is a guess dressed up as a fact.</Quote>

            <p>
              Seen that way, good memory habits look less like keeping a diary and more like a
              small experiment. The agent fails at something. It writes down what happened, comes
              up with a theory, tests it, and only then saves the result as a rule. The part most
              setups skip is writing down how the rule was checked. Without that, the next session
              has no idea how much to trust it.
            </p>

            <pre className="font-mono" style={codeBlockStyle}>{`## Rule: invoice dates are in the vendor's timezone
verified: 2026-11-28, reconciled 14 invoices against bank feed, 0 mismatches
why: 3 "late payment" flags last week were UTC-vs-IST date shifts
trap: the PDF header shows UTC; the line items do not
scope: vendors in the EU and India only, unconfirmed elsewhere`}</pre>

            <p>
              Now compare that with what a weaker setup saves. &quot;Dates might be wrong
              sometimes, check timezones.&quot; Both are memories, but only the first one tells
              the next session what to do. Newer frontier models write the first kind on their own
              far more often than older ones. Older models mostly write guesses.
            </p>

            <h2 className="font-serif" style={h2Style}>
              What should an AI agent remember?
            </h2>

            <p>
              Our main rule is simple. Don&apos;t save anything the agent can just look at again.
            </p>
            <p>
              Picture two agents clearing the same backlog of support tickets. The first one
              writes a file for every ticket, every customer and every product it touches. After a
              few days it has hundreds of files across dozens of folders. Most of them repeat what
              is already in the ticketing system, a lot of it is out of date, and the agent
              spends real time tidying its own notes when it should be answering customers.
            </p>
            <p>
              The second keeps maybe ten files. A short top page with its goal and plan. A few
              pages of tested rules, like &quot;refunds over the limit always go to billing, never
              promise a date&quot;. A list of traps. It saves strategy and skips the scenery. It
              clears more tickets and makes fewer mistakes, and it isn&apos;t close.
            </p>
            <p>Worth saving:</p>
            <ul style={listStyle}>
              <li>Rules that have been tested, and the evidence for them</li>
              <li>Current goals, plans, and what has already been tried</li>
              <li>User and team preferences that aren&apos;t written down anywhere else</li>
              <li>Decisions, with the reason behind each one</li>
              <li>Traps, meaning things that look right and aren&apos;t</li>
            </ul>
            <p>
              Not worth saving are file contents, what&apos;s on screen right now, records that
              already live in a CRM or database, and anything that will look different the next
              time you check.
            </p>

            <h2 className="font-serif" style={h2Style}>
              How to steer what an agent writes down
            </h2>

            <p>
              The instinct is to write detailed memory rules. Log every error. Only log failures.
              One file per customer. With strong current models this often backfires. &quot;Only
              log failures&quot; sounds tidy, and it quietly throws away the strategies that
              worked, which were the most useful thing to keep.
            </p>
            <p>
              What works better is telling the model what memory is for. Something like
              &quot;this folder is how future sessions learn from this one, so keep whatever would
              have saved you time today&quot;. Then let it use judgement, and have it write a note
              when a user asks or when something is clearly worth keeping.
            </p>
            <p>
              Smaller and older models are another story. They often skip reading memory at all,
              or save theories as facts without testing them. For those, explicit steps help a
              lot. Read the memory folder first. Test a theory before saving it as a rule. Match
              the amount of hand-holding to the model, and check it again every time you upgrade.
              The right setting moves with each generation. We go deeper on tuning the system
              around the model in our guide to the{' '}
              <Link href="/insights/ai-agent-harness" style={linkStyle}>
                AI agent harness
              </Link>
              .
            </p>

            <h2 className="font-serif" style={h2Style}>
              Why AI agents need to dream
            </h2>

            <p>
              Even an agent with great judgement writes its notes mid-task, with half the picture,
              while trying to do something else. Some notes will be wrong. Some will be right
              today and wrong next month. Some will repeat each other. And there are patterns that
              only show up across dozens of sessions, which no single session can see.
            </p>
            <p>
              Dreaming is our name for the job that fixes this. It runs between sessions, reads
              the logs, and reworks memory with hindsight. Researchers call the broader idea
              sleep-time compute, meaning you use idle time to think ahead. Here the agent uses it
              to think back over its own work. The job moves information both ways. It goes down
              to check notes against the raw logs, and up to turn checked notes into wiki pages
              and promote the important ones into the always-loaded file.
            </p>

            <pre className="font-mono" style={codeBlockStyle}>{`for each session since last dream:
    read transcript + notes written during it
    for each note:
        verify against transcript   → keep · fix · delete
        merge with existing pages   → no duplicates
    update wiki pages and links      → repair broken links, fill gaps
    re-rank always-loaded file       → promote what is used, demote the rest
log what changed, and why`}</pre>

            <h3 className="font-serif" style={h3Style}>
              It fixes wrong memories
            </h3>
            <p>
              This is the job that matters most. A wrong note is worse than no note, because the
              next session trusts it. We&apos;ve watched agents mark a task as finished when it
              wasn&apos;t, or save an ID or config value incorrectly. Then they lose hours walking
              into the same wall, session after session, because their own memory sent them
              there. A dreaming pass that compares the note with what the log actually shows
              catches this. Often that one fix is the difference between an agent that makes
              progress and one that loops forever.
            </p>

            <h3 className="font-serif" style={h3Style}>
              It builds a knowledge wiki
            </h3>
            <p>
              Over many passes, the job can turn a pile of notes and documents into a wiki, one
              page per customer or system, linked together. On big document sets the wiki keeps
              gaining pages and links with every pass. In our experience a wiki plus ordinary
              search beats search alone, and it usually spends fewer tokens per question.
            </p>
            <p>
              The gains are uneven, though. Wikis shine on questions that need several documents,
              a judgement call, or some arithmetic across sources. When the answer sits in one
              document, search already finds it and the wiki adds almost nothing. Wikis can also
              bloat. Leave one alone long enough and it can grow bigger than the documents it
              summarises, which defeats the point of a summary. Keep search as the base and treat
              the wiki as a shortcut on top.
            </p>

            <h3 className="font-serif" style={h3Style}>
              It keeps the always-loaded file small
            </h3>
            <p>
              The always-loaded file is the most powerful layer and the most dangerous. Every line
              costs tokens on every run. A wrong line gets repeated in every session. And long
              instruction files get followed less reliably than short ones. So the goal isn&apos;t
              to promote everything important. It&apos;s to keep this file an index of short lines
              that point to detail one level down.
            </p>

            <pre className="font-mono" style={codeBlockStyle}>{`memory/
├── MEMORY.md            ← loaded every session, kept short
│     - Goal: close Q4 reconciliation backlog → plans/q4.md
│     - Billing rules (tested)                → rules/billing.md
│     - Known traps                           → traps.md
├── plans/q4.md
├── rules/billing.md
├── traps.md
└── wiki/
      ├── vendors/acme.md
      └── vendors/northwind.md`}</pre>

            <p>
              The dreaming job pushes detail down, leaves a link behind, and only pulls a line up
              when sessions keep needing it.
            </p>

            <h3 className="font-serif" style={h3Style}>
              It can be pointed at a goal
            </h3>
            <p>
              How memory gets built matters as much as what goes in. Here&apos;s a failure we see
              a lot. Several agents write to one shared table at once, overwrite each other
              without noticing, and part of what they found just vanishes. Giving each entity its
              own page, with key facts quoted exactly, stops the collisions. The nice part is that
              an agent can find this kind of fix itself. It looks at what got lost, suggests a
              change to its own build instructions, rebuilds, and measures again.
            </p>
            <p>
              A second pass after a big build is worth it too. No single session sees the whole
              wiki, so you end up with links to pages that don&apos;t exist and topics nobody
              wrote up. A pass over the full set can repoint broken links, add the missing pages
              and write an index. It&apos;s the same idea as{' '}
              <Link href="/insights/self-healing-ai-agents" style={linkStyle}>
                self-healing AI agents
              </Link>
              , applied to knowledge instead of code.
            </p>

            <h2 className="font-serif" style={h2Style}>
              Agent memory trade-offs nobody has fully solved
            </h2>

            <DataTable head={['Question', 'The tension', 'What we do today']} rows={TRADEOFFS} />

            <p>
              One limit deserves saying plainly. Models are getting much better at judging what
              is worth keeping, but no model knows for sure what a future session will need.
              That&apos;s why you should never throw the raw logs away, and why memory needs a
              built-in way of being wrong.
            </p>

            <h2 className="font-serif" style={h2Style}>
              How to build AI agent memory, step by step
            </h2>

            <p>If we were adding memory to a production agent this week, we&apos;d go in this order.</p>

            <ol style={{ ...listStyle, gap: '0.85rem' }}>
              <li>
                <strong style={strong}>Keep and index every transcript.</strong> Everything else
                gets checked against it, and it&apos;s the cheapest layer to build.
              </li>
              <li>
                <strong style={strong}>Give the agent a memory folder and a reason.</strong> Tell
                it what memory is for. Only add read-first and test-first steps if the model needs
                them.
              </li>
              <li>
                <strong style={strong}>Ask for tested rules, not diary entries.</strong> Each rule
                should say how it was checked and where it applies.
              </li>
              <li>
                <strong style={strong}>Keep the always-loaded file an index.</strong> Short lines,
                links down, and a hard size limit.
              </li>
              <li>
                <strong style={strong}>Schedule a dreaming job.</strong> Nightly, or after every
                few sessions. Check notes against logs, merge, prune, fix links.
              </li>
              <li>
                <strong style={strong}>Add a wiki only where questions need synthesis.</strong>{' '}
                Pair it with search, give each entity its own page, and watch its size.
              </li>
              <li>
                <strong style={strong}>Measure it.</strong> Run a fixed set of test tasks with
                memory on and off. If memory doesn&apos;t move the score, it&apos;s just storage.
                Our guide to{' '}
                <Link href="/insights/ai-observability-for-production-ai-teams" style={linkStyle}>
                  AI observability
                </Link>{' '}
                covers how to track this, and{' '}
                <Link href="/insights/loop-engineering" style={linkStyle}>
                  loop engineering
                </Link>{' '}
                covers the feedback loops that make it improve over time.
              </li>
            </ol>

            <h2 className="font-serif" style={h2Style}>
              The short version
            </h2>

            <p>
              Giving an agent somewhere to write things down is the easy half of memory. The hard
              half is the slow work afterwards of figuring out which notes are true, which still
              matter, and how they fit together. People do that in their sleep. Agents need a
              scheduled job that does the same thing.
            </p>
            <p>
              So build the layers. Save only what the agent can&apos;t look up again. Treat every
              note as a guess until it&apos;s been checked against the logs. And let your agents
              dream. You won&apos;t end up with a bigger memory, but you&apos;ll have one you can
              actually trust.
            </p>
          </div>

          <div
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, rgba(251,191,36,0.3), transparent)',
              margin: '3rem 0',
            }}
            aria-hidden
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            <h2
              className="font-mono"
              style={{
                fontSize: '0.625rem',
                fontWeight: 400,
                lineHeight: 1.6,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
                marginBottom: '1.5rem',
              }}
            >
              Frequently Asked Questions
            </h2>

            {FAQS.map(({ q, a }, i) => (
              <div
                key={i}
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.07)',
                  padding: '1.25rem 0',
                }}
              >
                <h3
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(0.9375rem, 1.8vw, 1rem)',
                    fontWeight: 700,
                    color: 'var(--color-text-primary)',
                    lineHeight: 1.45,
                    marginBottom: '0.625rem',
                  }}
                >
                  {q}
                </h3>
                <p
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(0.875rem, 1.6vw, 0.9375rem)',
                    lineHeight: 1.75,
                    color: 'var(--color-text-secondary)',
                    margin: 0,
                  }}
                >
                  {a}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              height: '1px',
              background: 'linear-gradient(90deg, rgba(251,191,36,0.3), transparent)',
              margin: '3rem 0',
            }}
            aria-hidden
          />

          <div
            style={{
              background: 'var(--color-bg-card)',
              border: '1px solid rgba(251,191,36,0.15)',
              borderRadius: '1rem',
              padding: 'clamp(1.75rem, 4vw, 2.5rem)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <p
              className="font-mono"
              style={{
                fontSize: '0.625rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)',
              }}
            >
              Agents That Learn on the Job
            </p>
            <h3
              className="font-serif"
              style={{
                fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                maxWidth: '500px',
                lineHeight: 1.3,
                margin: 0,
              }}
            >
              Tired of agents that start from zero every morning?
            </h3>
            <p
              className="font-serif"
              style={{
                fontSize: 'clamp(0.875rem, 1.6vw, 1rem)',
                color: 'var(--color-text-secondary)',
                maxWidth: '480px',
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              We build memory for production agents at Invisigent. That means session logs you
              can search, rule files that say how each rule was checked, knowledge wikis, and the
              overnight jobs that keep all of it accurate.
            </p>
            <Link
              href="/contact"
              className="btn-accent"
              style={{ textDecoration: 'none', marginTop: '0.5rem' }}
            >
              Talk to Us About Agent Memory &rarr;
            </Link>
          </div>
        </article>
      </main>

      <InvisigentLogoSection />
      <FooterSection />
    </>
  );
}
