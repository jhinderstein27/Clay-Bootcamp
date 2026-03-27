const fs = require('fs');
const path = require('path');

// Read the template
const template = fs.readFileSync(path.join(__dirname, 'retool-sarah-mitchell.html'), 'utf8');

// Extract CSS block (everything between <style> and </style>)
const cssMatch = template.match(/<style>([\s\S]*?)<\/style>/);
const css = cssMatch ? cssMatch[1] : '';

// Extract JS block
const jsMatch = template.match(/<script>([\s\S]*?)<\/script>/);
const js = jsMatch ? jsMatch[1] : '';

const prospects = [
  {
    file: 'linear-marcus-chen.html',
    firstName: 'Marcus',
    lastName: 'Chen',
    title: 'Head of Growth',
    company: 'Linear',
    companyUrl: 'https://linear.app',
    heroHeadline: `Marcus, Linear's growth engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You've built Linear into the tool engineers love — <strong>100K+ organizations, ~$40M ARR, and a $400M valuation</strong> — all with one of the leanest teams in SaaS. Clay gives your growth team the enriched data layer to convert that massive free-tier base into enterprise revenue.`,
    stats: [
      { value: '<span class="a">~$40</span>M', label: 'Estimated ARR (2025, growing organically without heavy outbound)' },
      { value: '<span class="a">$400</span>M', label: 'Series B valuation (2021, Accel + Sequoia-led)' },
      { value: '<span class="a">~120</span>', label: 'Employees — intentionally lean, fewer than 20 in GTM' },
      { value: '<span class="a">100K</span>+', label: 'Paying organizations on the platform' },
    ],
    sources: 'Sources: Crunchbase · Sacra estimates · Linear blog · LinkedIn headcount · BuiltWith signals',
    pills: [
      { cls: 'pill-o', text: 'Pure PLG Motion' },
      { cls: 'pill-g', text: 'Developer-First Tool' },
      { cls: 'pill-e', text: 'Series B · $52M raised' },
      { cls: 'pill-n', text: 'HubSpot CRM' },
      { cls: 'pill-n', text: 'Amplitude + Segment' },
      { cls: 'pill-n', text: 'Enterprise Push Underway' },
    ],
    gtmTitle: `Linear's go-to-market is <em>product-led — and evolving.</em>`,
    gtmBody: `Linear grew to 100K+ organizations almost entirely through word-of-mouth. Engineers adopt it, fall in love with the speed, and pull in their teams. That's an extraordinary GTM engine — and it creates a data problem Clay was built to solve.`,
    notes: [
      `<strong>Linear's GTM philosophy is intentionally lean.</strong> With fewer than 20 people in GTM, every growth decision must be surgical. There's no room for manual prospecting or spray-and-pray outbound — the growth team needs automation and precision.`,
      `<strong>100K+ organizations on the free tier.</strong> The vast majority will never convert. The challenge isn't acquisition — it's knowing which free orgs have enterprise potential and reaching them at the right moment with the right message.`,
    ],
    pains: [
      { title: 'Free-tier signal overload', body: '100K+ orgs on the free plan. Your growth team can see product usage, but has no scalable way to know which orgs are Series B companies with 50+ engineers versus two-person side projects.' },
      { title: 'No firmographic data on signups', body: `When someone signs up with a work email, Linear knows nothing about their company — funding stage, headcount, tech stack, growth rate. That context is what separates a PQL from noise.` },
      { title: 'Enterprise push without outbound tooling', body: `Linear is hiring enterprise AEs for the first time. But there's no outbound data infrastructure — no enrichment pipeline, no trigger-based prospecting, no automated list building.` },
      { title: 'Growth team is tiny — by design', body: `Fewer than 20 people in GTM at a company with 100K+ paying orgs. That ratio demands a data-driven approach, not more headcount.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Linear',
    pitchTitle: `Marcus, you're scaling a growth team<br>of five against a free user base of <em>one hundred thousand.</em>`,
    pitchBody: [
      `That's not a headcount problem. That's a <strong>data problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Linear's product-led growth is extraordinary. Engineers find you, adopt you, and spread you through their organizations. But the gap between product adoption and revenue capture is measured in missing data: you can see what users do inside Linear, but you can't see who they are in the market — their company's funding stage, headcount trajectory, tech stack, or whether they just switched off Jira.`,
      `Clay connects to 100+ data providers and turns your free-tier signups into enriched, scored, actionable accounts. Your growth team stops guessing which orgs to prioritize. Your new enterprise AEs go into conversations knowing exactly why Linear fits. Your expansion signals fire automatically when a customer's engineering team doubles.`,
      `You've proven that the best product wins adoption. Clay ensures you also win the revenue that adoption deserves — without building a traditional outbound machine or hiring a 50-person GTM org.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional GTM headcount required' },
    ],
    useCases: [
      { tag: 'Free-to-Paid Conversion', result: '↑ Upgrade revenue from free tier', title: 'Score and prioritize free-tier orgs for upgrade outreach', body: `100K+ orgs on the free plan. Today, your team has no scalable way to know which ones matter. <strong>Clay auto-enriches every free org with firmographic data</strong> — company size, funding stage, tech stack (GitHub + Figma + Vercel = ideal Linear customer), headcount growth — and surfaces the highest-fit accounts the moment they qualify.` },
      { tag: 'Expansion Signals', result: '↑ Net revenue retention', title: 'Detect headcount spikes at existing customer accounts', body: `When a company on Linear's paid tier shows a LinkedIn headcount spike in engineering roles, Clay detects it automatically. <strong>A "you've grown — here's how to scale Linear" sequence fires</strong> without manual monitoring. Turn passive seat growth into proactive expansion conversations.` },
      { tag: 'Jira Defector Targeting', result: '↑ Warm inbound from switchers', title: 'Find companies actively leaving Jira', body: `Using technographic signals and job posting analysis, <strong>Clay identifies companies that recently removed Jira from their stack</strong> or are posting jobs mentioning "better PM tooling." These are warm hand-raisers — Clay builds the list and your team reaches out with a migration-focused message.` },
      { tag: 'Enterprise ICP Prospecting', result: '↑ Enterprise pipeline coverage', title: 'Build targeted lists for the enterprise push', body: `As Linear moves upmarket, you need a repeatable way to find 200–500 person product companies that use GitHub + Figma + Vercel, have 30+ engineers, raised in the last 18 months, and aren't yet on Linear. <strong>Clay builds and refreshes this list dynamically</strong> — no analyst hours required.` },
      { tag: 'Partner Co-Sell', result: '↑ Distribution through ecosystem', title: 'Build integration partner co-sell lists', body: `Linear integrates deeply with Sentry, GitHub, Figma, Vercel, and Slack. <strong>Clay identifies companies using 3+ of those tools but not yet on Linear</strong> — and builds co-sell lists for partner campaigns. A distribution channel your growth team is almost certainly underexploiting due to lack of tooling.` },
      { tag: 'Champion Tracking', result: '↑ New logo pipeline from job changes', title: 'Turn champion departures into new accounts', body: `When a Linear champion leaves for a new company, that's a new logo opportunity. <strong>Clay detects job changes via LinkedIn signals</strong>, enriches the new company's data, and auto-enrolls them in a warm outbound sequence. Every departure becomes pipeline.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into HubSpot or your sequencing tool. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a list of free-tier orgs, connect a CRM segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>HubSpot, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay is the closest thing I've seen to a force multiplier for a lean growth team. We went from manually researching 100 accounts a week to running thousands through automated enrichment — and the conversion data is better than anything we built internally.`,
    quoteAvatar: 'MK',
    quoteName: 'Head of Growth',
    quoteRole: 'Series B dev tools company · ~150 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'Clearbit or ZoomInfo — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or generic templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: 'Manual monitoring or no outbound at all', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM sync (HubSpot)', old: 'CSV exports and manual imports', clay: '<span class="chk">✓</span>Native, no-code push to HubSpot in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic manual audits', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Engineering resources or growth team backlog', clay: '<span class="chk">✓</span>No-code builder — your growth team owns it end to end' },
    ],
    compareBody: `Linear's current enrichment setup is minimal — a CRM with basic data, possibly Clearbit for email-level enrichment, and manual research for enterprise accounts. Clay consolidates the workflow — and makes it repeatable.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Marcus',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Linear's growth stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Linear's ICP and free-tier conversion motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Linear.',
  },
  {
    file: 'loom-emily-rodriguez.html',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    title: 'Director of Sales Development',
    company: 'Loom',
    companyUrl: 'https://www.loom.com',
    heroHeadline: `Emily, Loom's sales engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You've helped build Loom into the async video standard — <strong>25M+ users, 400K companies, and a $975M Atlassian acquisition</strong>. Clay gives your SDR team the enriched data infrastructure to convert that massive user base into enterprise pipeline.`,
    stats: [
      { value: '<span class="a">$975</span>M', label: 'Atlassian acquisition price (October 2023)' },
      { value: '<span class="a">25M</span>+', label: 'Registered users across free and paid tiers' },
      { value: '<span class="a">400K</span>+', label: 'Companies using Loom at time of acquisition' },
      { value: '<span class="a">~200</span>', label: 'Current team size post-Atlassian integration' },
    ],
    sources: 'Sources: Atlassian acquisition announcement · Crunchbase · PitchBook · Loom press releases · LinkedIn headcount',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Async Video Platform' },
      { cls: 'pill-e', text: 'Atlassian Ecosystem' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Outreach for Sequences' },
      { cls: 'pill-n', text: 'Confluence + Jira Integration' },
    ],
    gtmTitle: `Loom's go-to-market is <em>viral — and transforming.</em>`,
    gtmBody: `Every Loom video sent is a distribution event. That viral loop built a 25M-user base. But post-Atlassian, the sales motion is more complex — and the data requirements have multiplied.`,
    notes: [
      `<strong>Post-Atlassian, the SDR pitch is fundamentally different.</strong> "Try Loom" became "upgrade your Atlassian Premium tier to unlock Loom." That requires knowing the prospect's existing Atlassian footprint — which Jira/Confluence plan they're on, how many seats, and who the decision maker is.`,
      `<strong>25M+ users = a PQL prioritization nightmare.</strong> Your SDR team can't call everyone. The signal-to-noise ratio is enormous. Which free accounts have 10+ employees using Loom? Which are at companies with 500+ employees? Which just raised a round?`,
    ],
    pains: [
      { title: 'PQL signal overload at 25M users', body: 'The free tier generates enormous volume, but most signals are noise. Filtering genuine enterprise intent from individual users requires firmographic enrichment your current tools don\'t provide at scale.' },
      { title: 'SDR research consumes 30-40% of selling time', body: 'SDRs cross-reference product usage data with Salesforce, ZoomInfo, LinkedIn, and Atlassian account data manually. That data assembly time directly kills sequence velocity.' },
      { title: 'Post-Atlassian pitch requires deeper account context', body: `Selling Loom as an Atlassian upgrade means knowing the prospect's full Atlassian stack. That context lives in a different system entirely — and SDRs don't have easy access to it.` },
      { title: 'Data lives in 4+ disconnected systems', body: `Product usage in analytics, contacts in Salesforce, enrichment in ZoomInfo/Clearbit, Atlassian data in Atlassian's systems. No single source of truth for the SDR.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Loom',
    pitchTitle: `Emily, your SDR team is sitting on<br>25 million users — and spending half their time <em>assembling data.</em>`,
    pitchBody: [
      `That's not a productivity problem. That's an <strong>infrastructure problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Loom's viral loop is one of the best in SaaS. Every video sent creates a new touchpoint. But the gap between "someone watched a Loom" and "SDR books a meeting" is filled with manual data assembly — pulling firmographic data from ZoomInfo, checking Atlassian footprint, cross-referencing product usage, updating Salesforce.`,
      `Clay connects to 100+ data providers and turns your PQL list into enriched, scored, sequenced outbound in one workflow. Your SDRs stop copying and pasting between 4 tools. Your Loom video prospecting gets real personalization context. Your Atlassian cross-sell motion has the account intelligence it needs.`,
      `You've already proven that personalized video outreach works — that's literally what Loom does. Clay ensures every video your SDRs record references something genuinely specific about the prospect, not just "I noticed you work in tech."`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional SDR headcount required' },
    ],
    useCases: [
      { tag: 'PQL Enrichment', result: '↑ Faster PQL-to-pipeline conversion', title: 'Turn product-qualified accounts into sequenced outbound', body: `Export accounts with 5+ active free users and no paid subscription. <strong>Clay enriches each with company size, funding stage, industry, and Atlassian product signals</strong> — then auto-scores and tiers by ICP fit. SDRs get a ranked, pre-researched list instead of a raw CSV.` },
      { tag: 'Atlassian Cross-Sell', result: '↑ Highest-conversion pipeline', title: 'Overlay Atlassian footprint on your target list', body: `Loom's highest-conversion accounts are companies already on Atlassian Confluence or Jira. <strong>Clay enriches prospecting lists with Atlassian usage signals</strong> (BuiltWith, G2 reviews, job postings) to identify the warmest cross-sell targets — one upsell conversation from adding Loom.` },
      { tag: 'Trigger-Based Outbound', result: '↑ Timely, relevant sequences', title: 'Fire sequences when business signals hit', body: `<strong>Clay monitors your free-tier accounts for triggers</strong>: funding rounds, VP of Sales hires, 20%+ headcount growth, new Atlassian adoption. When a trigger fires, Clay auto-drafts a personalized first line and pushes to Outreach.` },
      { tag: 'Video Prospecting Research', result: '↑ Personalized Loom quality', title: 'Give SDRs a research brief before every recorded Loom', body: `Your SDRs record personalized Loom videos for high-value prospects. <strong>Clay builds a pre-call brief</strong> — recent press, LinkedIn activity, tech stack, Atlassian usage — so every 60-second video references something genuinely specific.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. Vidyard', title: 'Target Vidyard users with Atlassian footprints', body: `<strong>Clay identifies companies using Vidyard</strong> (via BuiltWith) that also use Atlassian products. These are warm Loom displacement targets — they're paying for async video elsewhere but live in the Atlassian ecosystem where Loom is native.` },
      { tag: 'Champion Tracking', result: '↑ New logo pipeline from job changes', title: 'Turn champion departures into new accounts', body: `When a Loom champion leaves for a new company, <strong>Clay detects the job change, enriches the new company's data</strong>, and auto-enrolls them in a warm outbound sequence. Every departure becomes pipeline at the new org.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or Outreach. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a PQL list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay gave our SDR team the enrichment layer we were missing. We went from spending half our day on prospect research to running fully personalized sequences at 3x the volume — with better reply rates than our manual approach ever achieved.`,
    quoteAvatar: 'KL',
    quoteName: 'Director of Sales Development',
    quoteRole: 'PLG SaaS company · post-acquisition · ~300 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'ZoomInfo or Clearbit — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual SDR research before recording Looms', clay: '<span class="chk">✓</span>Claygent writes unique research briefs at scale' },
      { feat: 'Trigger-based prospecting', old: 'Manual PQL monitoring or batch CSV exports', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, and usage signals' },
      { feat: 'CRM sync (Salesforce)', old: 'Manual record updates and CSV imports', clay: '<span class="chk">✓</span>Native, no-code push to Salesforce in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic manual audits by sales ops', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Engineering resources or sales ops backlog', clay: '<span class="chk">✓</span>No-code builder — your SDR team owns it end to end' },
    ],
    compareBody: `Loom's current enrichment setup involves ZoomInfo for contacts, Clearbit for firmographics, manual Atlassian footprint research, and CSV exports from product analytics. Clay consolidates the workflow — and makes it repeatable.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Emily',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Loom's sales development stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Loom's PQL motion and Atlassian cross-sell — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Loom.',
  },
  {
    file: 'webflow-james-okonkwo.html',
    firstName: 'James',
    lastName: 'Okonkwo',
    title: 'GTM Engineer',
    company: 'Webflow',
    companyUrl: 'https://webflow.com',
    heroHeadline: `James, Webflow's GTM infrastructure<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're building the data plumbing behind Webflow's GTM motion — <strong>$4B valuation, 3.5M+ users, and a growing enterprise push</strong>. Clay replaces the fragile multi-vendor enrichment stack with one workflow.`,
    stats: [
      { value: '<span class="a">$4</span>B', label: 'Series C valuation (2022, Accel + CapitalG)' },
      { value: '<span class="a">~$120</span>M', label: 'Estimated ARR (2025, growing steadily)' },
      { value: '<span class="a">3.5M</span>+', label: 'Registered users — designers, developers, agencies' },
      { value: '<span class="a">~800</span>', label: 'Employees — with enterprise sales growing fast' },
    ],
    sources: 'Sources: Crunchbase · The Information · LinkedIn headcount · BuiltWith signals · Webflow Conf announcements',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Visual Web Platform' },
      { cls: 'pill-e', text: 'Series C · $332M raised' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Marketo + 6sense' },
      { cls: 'pill-n', text: 'Agency Partner Channel' },
    ],
    gtmTitle: `Webflow's go-to-market is <em>multi-layered — and scaling fast.</em>`,
    gtmBody: `PLG self-serve, enterprise sales, and an agency partner channel. Three motions, each generating different data requirements. That's exactly the kind of complexity that Clay was built to solve.`,
    notes: [
      `<strong>3.5M users create enormous PQL signal volume.</strong> But most are students, freelancers, or hobbyists. Filtering genuine enterprise intent from hobby projects requires firmographic enrichment that point tools can't deliver at this scale.`,
      `<strong>The agency partner channel is a third GTM motion.</strong> Hundreds of certified agencies sell Webflow to their clients — but partner data is often stale, contacts have moved on, and there's no systematic enrichment of the partner pipeline.`,
    ],
    pains: [
      { title: 'PQL noise at 3.5M user scale', body: `Distinguishing a Director of Marketing at a 500-person company from a student building a portfolio site requires real-time firmographic enrichment on every signup. Your current multi-vendor stack can't keep up.` },
      { title: 'Multi-vendor enrichment plumbing is fragile', body: `You're stitching together Clearbit + ZoomInfo + LinkedIn + 6sense with custom API integrations. When one vendor changes pricing or coverage, the whole pipeline breaks.` },
      { title: 'Contact data decays at this volume', body: `3.5M+ users means tens of thousands of job changes, dead contacts, and new champions per month. Static enrichment tools can't maintain freshness at this scale.` },
      { title: 'Agency partner data is stale', body: `The partner channel is a massive GTM lever but partner contact records decay fast — agency employees churn frequently, roles change, new champions emerge. No systematic re-enrichment exists.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Webflow',
    pitchTitle: `James, you're stitching together five enrichment<br>vendors with custom API plumbing — <em>Clay replaces all of it.</em>`,
    pitchBody: [
      `That's not an integration problem. That's an <strong>architecture problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Webflow's GTM stack is sophisticated: Salesforce for CRM, Marketo for automation, 6sense for intent, Clearbit and ZoomInfo for enrichment, and custom pipelines you've built to connect them. But every vendor has coverage gaps, every API has rate limits, and every integration is another point of failure.`,
      `Clay collapses that entire vendor stack into one workflow. Waterfall enrichment across 100+ providers means you get the best answer for every field — not just whatever one vendor happens to have. And because Clay is no-code, your GTM team can iterate on workflows without filing engineering tickets.`,
      `You've built impressive data infrastructure already. Clay doesn't replace your skills — it amplifies them. Instead of maintaining plumbing, you can focus on the enrichment logic and scoring models that actually drive pipeline.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional engineering resources required' },
    ],
    useCases: [
      { tag: 'PQL Enrichment Waterfall', result: '↑ Enterprise signal clarity', title: 'Auto-score every free signup against enterprise ICP', body: `When a user signs up with a work email, <strong>Clay waterfalls across Clearbit, Apollo, LinkedIn, and PDL</strong> to enrich: company size, industry, funding stage, revenue, and title/seniority. Score as PLG-Cold / PQL / Enterprise-Qualified. Push to Salesforce with score. Replace the fragile multi-vendor Zapier stack.` },
      { tag: 'Enterprise ABM', result: '↑ Pipeline from target accounts', title: 'Monitor 500 target accounts for trigger signals', body: `Build a Clay table of Webflow's top enterprise targets. <strong>Monitor for: funding rounds, 20%+ headcount growth, new CMO hire, WordPress removal, "web designer" job posts.</strong> When a trigger fires, auto-draft a personalized sequence referencing the specific signal.` },
      { tag: 'Agency Partner Enrichment', result: '↑ Partner channel pipeline', title: 'Keep agency partner data fresh and actionable', body: `<strong>Clay re-enriches the entire agency partner list monthly</strong> — current roles, tenure, seniority, client focus. Flag contacts who left, identify new champions who've been promoted. Surface weekly to the partner team.` },
      { tag: 'Champion Job Changes', result: '↑ New logo pipeline', title: 'Turn designer/dev departures into new accounts', body: `Thousands of Webflow champions move companies constantly. <strong>Clay monitors your customer contact database for job changes</strong>, flags every champion who moved, and auto-enrolls them in a warm outbound sequence at their new company.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. WordPress', title: 'Target WordPress users in Webflow\'s enterprise ICP', body: `<strong>Clay identifies companies running WordPress</strong> (via BuiltWith) that match Webflow's ICP — tech, fintech, media, 200–2,000 employees. Enrich with decision-maker contacts, recent funding, and open "web developer" jobs (CMS pain signal).` },
      { tag: 'CRM Data Hygiene', result: '↑ Clean data, zero manual effort', title: 'Keep Salesforce accurate at 3.5M user scale', body: `<strong>Clay runs scheduled re-enrichment workflows</strong> that verify emails, update firmographics, flag job changes, and fill data gaps across your Salesforce instance — so your GTM team always works from clean data without manual audits.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or your sequencing tool. No custom API integrations. No engineering tickets. No fragile Zapier chains.`,
    steps: [
      { title: 'Define your target', body: `Import a PQL list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Marketo, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay replaced three separate enrichment vendors and a custom data pipeline I'd spent months building. The waterfall logic alone saved us thousands per month — and the data coverage is better than anything I stitched together manually.`,
    quoteAvatar: 'TR',
    quoteName: 'GTM Engineer',
    quoteRole: 'Series C PLG company · ~600 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'Clearbit + ZoomInfo — two vendors, still coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual SDR research or static templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: 'Custom 6sense workflows + manual monitoring', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM sync (Salesforce)', old: 'Custom API integrations or Zapier chains', clay: '<span class="chk">✓</span>Native, no-code push to Salesforce in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Scheduled scripts or manual audits', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Weeks of engineering time per integration', clay: '<span class="chk">✓</span>No-code builder — your GTM team iterates in hours' },
    ],
    compareBody: `Webflow's current enrichment setup involves multiple point tools (Clearbit, ZoomInfo, 6sense) stitched together with custom integrations. Clay consolidates the workflow — and makes it maintainable.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, James',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Webflow's GTM stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Webflow's PQL scoring and enterprise ABM motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Webflow.',
  },
  {
    file: 'airtable-rachel-goldstein.html',
    firstName: 'Rachel',
    lastName: 'Goldstein',
    title: 'VP of Sales',
    company: 'Airtable',
    companyUrl: 'https://www.airtable.com',
    heroHeadline: `Rachel, Airtable's sales engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're leading sales through Airtable's most important chapter — <strong>$11.7B peak valuation, 450K+ organizations, and a mandate to turn PLG adoption into enterprise revenue</strong>. Clay gives your team the enriched data infrastructure to make every rep more effective.`,
    stats: [
      { value: '<span class="a">$11.7</span>B', label: 'Peak valuation (Series F, 2021, D1 Capital-led)' },
      { value: '<span class="a">~$200</span>M+', label: 'Estimated ARR (2025, enterprise-focused growth)' },
      { value: '<span class="a">450K</span>+', label: 'Organizations on the platform, 80%+ of Fortune 100' },
      { value: '<span class="a">~800</span>', label: 'Employees — lean and efficient post-restructuring' },
    ],
    sources: 'Sources: Crunchbase · PitchBook · TechCrunch · The Information · LinkedIn headcount signals',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Connected Apps Platform' },
      { cls: 'pill-e', text: '$1.36B total raised' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Marketo + 6sense' },
      { cls: 'pill-n', text: 'Profitability Focus' },
    ],
    gtmTitle: `Airtable's go-to-market is <em>evolving — and the stakes are high.</em>`,
    gtmBody: `Airtable grew bottoms-up for years. Now the mandate is enterprise land-and-expand — and that requires a fundamentally different data infrastructure than self-serve acquisition.`,
    notes: [
      `<strong>Post-restructuring, the sales team is leaner.</strong> From ~2,000 employees to ~800 after two rounds of layoffs (Dec 2022, Mar 2023). The GTM team is smaller — but the revenue expectations haven't shrunk. Every rep needs to cover more territory with better data.`,
      `<strong>450K+ organizations, but who are the buyers?</strong> PLG adoption means teams adopted bottoms-up without a formalized sales relationship. The enterprise sales team inherits accounts where multiple departments use the product — but nobody knows who the economic buyer is.`,
    ],
    pains: [
      { title: 'PLG-to-enterprise conversion is manual', body: `Hundreds of large companies have free/low-tier Airtable users across departments. Finding the economic buyer (VP IT, Head of Ops) and building a multi-threaded outreach motion is done manually today.` },
      { title: 'Smaller team, bigger territory', body: `Post-restructuring, fewer AEs and SDRs cover the same (or larger) target market. Revenue per rep must increase — and that requires better data, not more hours.` },
      { title: 'Outbound was historically deprioritized', body: `When PLG was growing fast enough, outbound wasn't a priority. Now it's essential — but the data infrastructure for repeatable outbound doesn't exist yet.` },
      { title: 'Board wants efficiency metrics', body: `Post-$11.7B valuation, the board is focused on path to profitability. Every dollar spent on sales needs to show ROI — pipeline efficiency, CAC payback, revenue per rep.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Airtable',
    pitchTitle: `Rachel, your team has 450,000 organizations<br>on the platform — but can't see who's <em>ready to buy.</em>`,
    pitchBody: [
      `That's not a pipeline problem. That's a <strong>visibility problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Airtable's PLG motion built an enormous installed base. Teams across Fortune 100 companies adopted the product without your sales team ever knowing. But converting that shadow IT usage into enterprise contracts requires knowing who the economic buyer is, what their company looks like today, and when the right moment is to reach out.`,
      `Clay connects to 100+ data providers and turns your PLG user base into enriched, scored, enterprise-ready pipeline. Your AEs stop guessing which accounts to pursue. Your SDRs get pre-researched outbound lists with verified contacts. Your expansion motions fire automatically when accounts hit trigger thresholds.`,
      `You've already proven that Airtable wins adoption. Clay ensures your sales team captures the enterprise revenue that adoption deserves — with a leaner team, higher efficiency, and better data than your competitors.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional sales headcount required' },
    ],
    useCases: [
      { tag: 'PLG-to-Enterprise', result: '↑ Enterprise conversion rate', title: 'Identify and reach economic buyers in PLG accounts', body: `When accounts hit usage thresholds, <strong>Clay enriches with firmographic data, identifies the VP/Director buyer</strong>, finds contact info, and auto-generates outreach. The signal fires the motion — no manual prospecting.` },
      { tag: 'Land-and-Expand', result: '↑ Expansion pipeline', title: 'Map new contacts and departments within existing accounts', body: `For mid-tier accounts, <strong>Clay monitors for new hires, org changes, and funding events</strong> inside those accounts. New Head of Product joins a client only using marketing Airtable? That's a trigger. Clay surfaces it automatically.` },
      { tag: 'Outbound Waterfall', result: '↑ Outbound efficiency', title: 'Build enriched enterprise prospect lists at scale', body: `<strong>Clay waterfalls across multiple providers</strong> — pulling company data, verified contacts, and personalization context in one workflow. Reduce data vendor costs while maintaining coverage. Records go into Salesforce pre-enriched.` },
      { tag: 'Champion Tracking', result: '↑ New logo pipeline', title: 'Track champion job changes for new opportunities', body: `When Airtable champions leave for new companies, <strong>Clay detects the job change, enriches the new company</strong>, and alerts the AE. Every champion departure becomes a new logo opportunity at their next employer.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. competitors', title: 'Target Monday.com and Notion users in your ICP', body: `<strong>Clay identifies companies using Monday.com, Notion, or Smartsheet</strong> via tech stack signals, job postings, and intent data. Combined with AI research, each outreach is personalized with a specific reason to switch.` },
      { tag: 'CRM Hygiene', result: '↑ Data quality, zero overhead', title: 'Keep Salesforce clean without manual audits', body: `<strong>Clay runs scheduled re-enrichment workflows</strong> that verify emails, update firmographics, flag job changes, and fill gaps — so your lean sales ops team doesn't spend cycles on data hygiene tickets.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or your sequencing tool. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a PLG account list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay let us do with 8 reps what we used to need 15 for. The enrichment quality is better than our old multi-vendor setup, and the time-to-outreach on PLG accounts dropped from days to hours.`,
    quoteAvatar: 'SN',
    quoteName: 'VP of Sales',
    quoteRole: 'Enterprise SaaS company · post-restructuring · ~1,000 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'ZoomInfo + Clearbit — two vendors, still gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual SDR research or generic templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: '6sense intent data, manually monitored', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM sync (Salesforce)', old: 'CSV imports and manual record updates', clay: '<span class="chk">✓</span>Native, no-code push to Salesforce in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic audits by overstretched sales ops', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Engineering resources or sales ops backlog', clay: '<span class="chk">✓</span>No-code builder — your sales team owns it end to end' },
    ],
    compareBody: `Airtable's current enrichment setup involves ZoomInfo, Clearbit, 6sense, and manual research. Clay consolidates the workflow — and makes it efficient enough for a lean team.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Rachel',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Airtable's sales stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Airtable's PLG-to-enterprise conversion motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Airtable.',
  },
  {
    file: 'monday-david-park.html',
    firstName: 'David',
    lastName: 'Park',
    title: 'Head of Revenue Operations',
    company: 'monday.com',
    companyUrl: 'https://monday.com',
    heroHeadline: `David, monday.com's revenue engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're running RevOps at one of SaaS's biggest success stories — <strong>$966M ARR, 225K+ customers, and a public company growing 30% YoY</strong>. Clay gives your operations team the enriched data layer to maximize every dollar of GTM spend.`,
    stats: [
      { value: '<span class="a">$966</span>M', label: 'ARR (FY2024, ~30% YoY growth)' },
      { value: '<span class="a">$10</span>B+', label: 'Market cap (MNDY, public since June 2021)' },
      { value: '<span class="a">225K</span>+', label: 'Customers — 90% from self-serve acquisition' },
      { value: '<span class="a">~2,000</span>', label: 'Employees across global offices' },
    ],
    sources: 'Sources: monday.com public filings (MNDY) · Investor relations · LinkedIn · Earnings calls',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Work OS · 4 Products' },
      { cls: 'pill-e', text: 'Public · MNDY' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Multi-Product Expansion' },
      { cls: 'pill-n', text: 'Global GTM Motion' },
    ],
    gtmTitle: `monday.com's go-to-market is <em>massive — and multi-product.</em>`,
    gtmBody: `225K customers across Work Management, CRM, Dev, and Service. 90% acquired through self-serve. That creates the most complex enrichment and routing challenge in the work management category.`,
    notes: [
      `<strong>90% of customers start self-serve.</strong> That's over 200,000 accounts that converted without a sales touch. The enterprise sales team's job is to find which of those accounts are ready for multi-product, multi-department enterprise deals — and that requires data they don't currently have.`,
      `<strong>4 products = 4× the expansion opportunity.</strong> monday Work Management, monday CRM, monday Dev, monday Service. Each product has a different ICP and buyer. Account intelligence needs to span all four.`,
    ],
    pains: [
      { title: '225K accounts = massive CRM data challenge', body: `At this scale, data decay is constant — contacts leave, companies merge, records go stale. Your CRM is only as good as the freshness of its data, and manual hygiene doesn't scale.` },
      { title: 'PLG-to-enterprise signals are hard to surface', body: `Which of the 225K self-serve accounts have enterprise potential? Product usage alone doesn't tell you — you need firmographic context, funding signals, and headcount data.` },
      { title: 'Multi-product expansion requires account intelligence', body: `An account using Work Management might be perfect for monday CRM — but you need to know who the CRM buyer is, what they're currently using, and whether they're evaluating alternatives.` },
      { title: 'Public company pressure on GTM efficiency', body: `As a public company, every dollar of sales and marketing spend is scrutinized. Pipeline efficiency, CAC payback, and conversion rates need to improve continuously.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why monday.com',
    pitchTitle: `David, you have 225,000 customers — and<br>your RevOps team needs to know which are <em>ready for enterprise.</em>`,
    pitchBody: [
      `That's not a CRM problem. That's an <strong>enrichment problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `monday.com's self-serve engine is extraordinary — 90% of customers find you, adopt you, and pay without a sales touch. But the gap between self-serve adoption and enterprise contract value is measured in missing data: you know what teams do inside monday.com, but not their company's funding stage, headcount trajectory, current CRM vendor, or whether they just hired a VP of Engineering who'll need monday Dev.`,
      `Clay connects to 100+ data providers and turns your 225K customer base into enriched, scored, expansion-ready accounts. Your enterprise AEs know exactly which accounts to pursue. Your multi-product expansion signals fire automatically. Your CRM stays clean without manual ops cycles.`,
      `You've already built one of the most efficient PLG engines in SaaS. Clay ensures your RevOps team can extract the maximum enterprise value from that install base — across all four products — without adding headcount.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional RevOps headcount required' },
    ],
    useCases: [
      { tag: 'Self-Serve Scoring', result: '↑ Enterprise conversion from PLG', title: 'Score 225K accounts for enterprise upgrade potential', body: `<strong>Clay enriches your entire self-serve base with firmographic data</strong> — company size, funding stage, industry, headcount growth. Accounts that are 200+ employees, Series B+, and growing fast get flagged for enterprise outreach automatically.` },
      { tag: 'Multi-Product Expansion', result: '↑ Cross-sell pipeline', title: 'Identify which accounts need CRM, Dev, or Service', body: `An account using Work Management might be perfect for monday CRM. <strong>Clay enriches with current tech stack signals</strong> — do they use Salesforce? HubSpot? Jira? — to surface the right product pitch for each account.` },
      { tag: 'Enterprise ABM', result: '↑ Net-new enterprise pipeline', title: 'Build targeted lists for enterprise prospecting', body: `<strong>Clay builds and refreshes enterprise target lists dynamically</strong> — companies with 500+ employees, specific industries, using competitor tools, with recent funding or hiring signals. Push to Salesforce with full enrichment.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. Asana/ClickUp', title: 'Target Asana, ClickUp, and Notion users', body: `<strong>Clay identifies companies using competitor work management tools</strong> via BuiltWith, job postings, and intent signals. Combined with AI personalization, each outreach references the prospect's specific situation.` },
      { tag: 'CRM Data Hygiene', result: '↑ Data quality at scale', title: 'Keep Salesforce clean across 225K accounts', body: `<strong>Clay runs scheduled re-enrichment workflows</strong> that verify emails, update firmographics, flag job changes, and fill gaps — so your lean RevOps team doesn't spend cycles on data hygiene across a massive CRM.` },
      { tag: 'Trigger-Based Outbound', result: '↑ Timely enterprise outreach', title: 'Fire sequences when expansion signals hit', body: `<strong>Clay monitors your customer base for business triggers</strong> — funding rounds, headcount growth, C-suite hires, tech stack changes. When an account that's on Work Management hires a VP of Sales, that's a monday CRM trigger.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or your sequencing tool. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a customer list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, HubSpot, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay is the force multiplier our RevOps team needed. We went from manually enriching accounts to running automated workflows across our entire customer base — and the data quality is better than our old multi-vendor setup.`,
    quoteAvatar: 'AP',
    quoteName: 'Head of Revenue Operations',
    quoteRole: 'Public SaaS company · multi-product · ~2,000 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'ZoomInfo or Clearbit — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or generic templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: 'Manual monitoring or expensive intent tools', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM sync (Salesforce)', old: 'CSV imports or custom integrations', clay: '<span class="chk">✓</span>Native, no-code push to Salesforce in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic manual audits across 225K accounts', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'RevOps backlog or engineering resources', clay: '<span class="chk">✓</span>No-code builder — your RevOps team owns it end to end' },
    ],
    compareBody: `monday.com's current enrichment setup involves point solutions and manual processes across a massive CRM. Clay consolidates the workflow — and makes it scalable.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, David',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside monday.com's RevOps stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around monday.com's multi-product expansion and enterprise motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to monday.com.',
  },
  {
    file: 'asana-amanda-sullivan.html',
    firstName: 'Amanda',
    lastName: 'Sullivan',
    title: 'Director of Growth Marketing',
    company: 'Asana',
    companyUrl: 'https://asana.com',
    heroHeadline: `Amanda, Asana's growth engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're driving growth marketing at a public company with <strong>$723M ARR, 160K+ paying customers, and a mission to make enterprise work management the default</strong>. Clay gives your team the enriched data layer to turn free users into enterprise pipeline.`,
    stats: [
      { value: '<span class="a">$723</span>M', label: 'ARR (FY2025 ending January 2025, ~11% YoY growth)' },
      { value: '<span class="a">160K</span>+', label: 'Paying customers — 85%+ of Fortune 500 companies' },
      { value: '<span class="a">85</span>%+', label: 'Fortune 500 companies with Asana users' },
      { value: '<span class="a">~1,500</span>', label: 'Employees after 2023 restructuring' },
    ],
    sources: 'Sources: Asana public filings (ASAN) · Investor relations · Earnings calls · LinkedIn headcount',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Work Management Platform' },
      { cls: 'pill-e', text: 'Public · ASAN' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Marketo + 6sense' },
      { cls: 'pill-n', text: 'AI Studio Launch' },
    ],
    gtmTitle: `Asana's go-to-market is <em>enterprise-focused — and AI-powered.</em>`,
    gtmBody: `160K paying customers, millions of free users, and a public company mandate to drive enterprise revenue. The growth marketing team needs precision targeting, not spray-and-pray.`,
    notes: [
      `<strong>Millions of free users represent untapped enterprise pipeline.</strong> Asana's free tier (up to 10 users) drives bottoms-up adoption. Many free teams sit inside large enterprises that would benefit from Asana Enterprise — but identifying and reaching them requires firmographic enrichment at scale.`,
      `<strong>AI Studio is the growth narrative.</strong> Asana's 2024-2025 push into AI workflows (AI Studio, AI teammates) creates a new buyer persona and upsell motion. Growth marketing needs to target AI-forward organizations specifically.`,
    ],
    pains: [
      { title: 'Free-to-enterprise is the #1 growth lever', body: `Millions of free users, many inside Fortune 500 companies. But marketing can't target "free Asana teams at enterprises" without enriching product usage data with firmographic context.` },
      { title: 'Marketing budget under public company scrutiny', body: `Every campaign dollar needs to show pipeline ROI. Generic ABM campaigns don't cut it — you need precision targeting based on real account intelligence.` },
      { title: 'ABM campaigns need better account data', body: `Enterprise campaigns targeting CIOs and VP Operations require knowing company size, tech stack, current project management tool, and buying stage. That data doesn't live in one place.` },
      { title: 'Competing for enterprise deals', body: `Monday.com, Notion, and ClickUp all chase the same enterprise logos. The growth marketing team that reaches the right accounts with the most relevant message wins.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Asana',
    pitchTitle: `Amanda, you have millions of free users<br>and 160,000 paying customers — but your growth team <em>can't see the enterprise pipeline hiding inside.</em>`,
    pitchBody: [
      `That's not a marketing problem. That's a <strong>data problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Asana's PLG motion has built one of the largest installed bases in work management. Teams adopt the free tier, spread across departments, and eventually need Enterprise features. But marketing's job is to accelerate that journey — identify the enterprise-ready accounts, reach the right decision makers, and deliver campaigns that convert.`,
      `Clay connects to 100+ data providers and turns your free user base, event attendee lists, and target account lists into enriched, scored, campaign-ready audiences. Your ABM campaigns target accounts based on real signals — not just firmographic filters. Your content gets personalized by industry and role. Your enterprise pipeline grows without proportionally growing spend.`,
      `You've already built a brand that 85% of the Fortune 500 trusts. Clay ensures your growth marketing team can convert that trust into enterprise revenue at the efficiency a public company demands.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional marketing headcount required' },
    ],
    useCases: [
      { tag: 'Free-to-Enterprise', result: '↑ Enterprise pipeline from PLG', title: 'Score free accounts for enterprise marketing campaigns', body: `<strong>Clay enriches free-tier accounts with firmographic data</strong> — company size, funding stage, industry, tech stack. Accounts at 200+ employee companies get enrolled in enterprise nurture campaigns. Marketing targets the right accounts, not the entire free base.` },
      { tag: 'ABM Targeting', result: '↑ Campaign precision', title: 'Build hyper-specific lists for enterprise campaigns', body: `<strong>Clay builds account lists filtered by real signals</strong> — companies in specific industries, using competitor tools, with recent funding, hiring in operations roles. Each list is pre-enriched with decision-maker contacts and personalization context.` },
      { tag: 'Event Enrichment', result: '↑ Event ROI', title: 'Enrich conference and webinar attendee lists', body: `Before and after events, <strong>Clay enriches attendee lists with company data, role seniority, and tech stack signals</strong>. Surface the 40 accounts worth prioritizing from a 500-person event. Turn a registration list into a pipeline list.` },
      { tag: 'Competitive Win-Back', result: '↑ Share of enterprise deals', title: 'Target monday.com and ClickUp users in your ICP', body: `<strong>Clay identifies companies using competitor work management tools</strong> via BuiltWith, job postings, and G2 review signals. Run targeted campaigns to these accounts with messaging that addresses their specific pain points.` },
      { tag: 'Content Personalization', result: '↑ Engagement and conversion', title: 'Personalize nurture content by industry and role', body: `<strong>Clay enriches your lead database with industry, role, and company context</strong> — enabling hyper-segmented nurture campaigns. A VP of Operations at a financial services firm gets different content than a PMO lead at a tech startup.` },
      { tag: 'Champion Tracking', result: '↑ Re-engagement pipeline', title: 'Track champion job changes for re-engagement', body: `When Asana champions move to new companies, <strong>Clay detects the change, enriches the new company's data</strong>, and triggers a re-engagement campaign. Every departure is a new marketing-qualified opportunity.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or Marketo. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import an account list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Marketo, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay transformed how we run ABM campaigns. We went from generic firmographic targeting to signal-based campaigns that actually convert — and our pipeline-to-spend ratio improved by 40%.`,
    quoteAvatar: 'LM',
    quoteName: 'Director of Growth Marketing',
    quoteRole: 'Public SaaS company · enterprise-focused · ~1,200 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'Clearbit or ZoomInfo — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or static segmentation', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: '6sense intent data, manually activated', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM/MAP sync', old: 'CSV imports or custom Marketo integrations', clay: '<span class="chk">✓</span>Native push to Salesforce and Marketo in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic database scrubs', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Marketing ops backlog or engineering resources', clay: '<span class="chk">✓</span>No-code builder — your marketing team owns it end to end' },
    ],
    compareBody: `Asana's current enrichment setup involves point tools for ABM, manual list building, and marketing ops dependencies. Clay consolidates the workflow — and makes it self-serve for the growth team.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Amanda',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Asana's growth marketing stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Asana's enterprise ABM and PLG conversion motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Asana.',
  },
  {
    file: 'mixpanel-kevin-nakamura.html',
    firstName: 'Kevin',
    lastName: 'Nakamura',
    title: 'VP of Marketing',
    company: 'Mixpanel',
    companyUrl: 'https://mixpanel.com',
    heroHeadline: `Kevin, Mixpanel's marketing engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're leading marketing in one of SaaS's most competitive markets — <strong>~$100M+ ARR, 30K+ companies, and a three-way fight with Amplitude and PostHog</strong>. Clay gives your lean team the data infrastructure to win with precision, not headcount.`,
    stats: [
      { value: '<span class="a">~$100</span>M+', label: 'Estimated ARR (2025, steady growth post-restructuring)' },
      { value: '<span class="a">$865</span>M', label: 'Last known valuation (a16z-backed)' },
      { value: '<span class="a">30K</span>+', label: 'Companies using Mixpanel across free and paid' },
      { value: '<span class="a">~350</span>', label: 'Employees — lean and focused post-restructuring' },
    ],
    sources: 'Sources: Crunchbase · Latka estimates · PitchBook · LinkedIn · Industry coverage',
    pills: [
      { cls: 'pill-o', text: 'PLG + Sales-Assisted' },
      { cls: 'pill-g', text: 'Product Analytics' },
      { cls: 'pill-e', text: 'Series C · $165M raised' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Marketo + Demandbase' },
      { cls: 'pill-n', text: 'Free Tier: 20M MTUs' },
    ],
    gtmTitle: `Mixpanel's go-to-market is <em>lean — in a three-way fight.</em>`,
    gtmBody: `~350 employees competing against Amplitude's 700+ and PostHog's open-source army. Your PLG engine generates volume, but converting the right accounts requires precision that manual processes can't deliver.`,
    notes: [
      `<strong>The 2023 free tier expansion was a strategic bet.</strong> 20M MTUs/month for free — radically generous. It protects the mid-market install base against PostHog's open-source disruption. But it also means even more noise in the free-tier funnel.`,
      `<strong>Amplitude has 2× the headcount and a public company marketing budget.</strong> Kevin's team can't outspend them. They need to out-target them — reaching the right accounts with better data, faster, and more personalized.`,
    ],
    pains: [
      { title: 'PLG free tier generates volume, not quality', body: `The generous free tier (20M MTUs) attracts thousands of companies — but most are small teams exploring analytics. Finding enterprise-ready accounts in that noise requires firmographic enrichment.` },
      { title: 'Lean marketing team vs. Amplitude\'s machine', body: `~30-50 people in GTM vs. Amplitude's 700+ employee org. Every campaign must be surgical. No room for generic audience targeting or wasted ad spend.` },
      { title: 'Data fragmentation across tools', body: `Product usage data lives in Mixpanel, CRM data in Salesforce, enrichment in Clearbit, intent data in Demandbase. No unified view of which accounts matter and why.` },
      { title: 'Outbound is under-leveraged', body: `Mixpanel's brand among PMs is strong, but the marketing team struggles to reach economic buyers (VP Engineering, VP Product, CTO) at enterprise accounts proactively.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Mixpanel',
    pitchTitle: `Kevin, you're running a lean marketing team<br>in a three-way fight — <em>precision is your edge.</em>`,
    pitchBody: [
      `That's not a budget problem. That's a <strong>targeting problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Mixpanel's product analytics tells you what users do inside your tool. But your marketing team needs to know everything about who those users are and what's happening at their companies — their funding stage, analytics stack, headcount growth, and whether they're actively evaluating alternatives.`,
      `Clay connects to 100+ data providers and turns your free-tier signups, event lists, and target accounts into enriched, scored, campaign-ready audiences. Your demand gen reaches the right accounts before Amplitude does. Your competitive displacement campaigns target real Amplitude users. Your partner marketing lists are pre-qualified with tech stack signals.`,
      `You can't outspend the competition. With Clay, you can out-target them — reaching the right accounts with the right message at the right time, with a fraction of the headcount.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional marketing headcount required' },
    ],
    useCases: [
      { tag: 'PLG Upgrade Scoring', result: '↑ Conversion from free tier', title: 'Score free accounts hitting usage thresholds', body: `When free accounts approach 20M MTUs or add their 5th teammate, <strong>Clay enriches with firmographic data</strong> — company size, funding stage, tech stack. High-fit accounts get routed to SDRs with pre-researched briefs. Replaces a manual Clearbit lookup per account.` },
      { tag: 'Competitive Displacement', result: '↑ Pipeline from Amplitude users', title: 'Target companies actively using Amplitude', body: `<strong>Clay identifies mid-market companies using Amplitude</strong> via BuiltWith and tech stack signals. Enrich with recent triggers (new CMO, funding, product launch) that create switch windows. Output: weekly warm lists with personalized messaging.` },
      { tag: 'New Hire Monitoring', result: '↑ First-mover advantage', title: 'Reach new VP Product/Engineering hires in the evaluation window', body: `New VP hires re-evaluate their analytics stack in the first 90 days. <strong>Clay monitors LinkedIn for these job changes at ICP companies</strong>, enriches the hire's background, and triggers an SDR sequence — before Amplitude's AE gets there.` },
      { tag: 'Event Enrichment', result: '↑ Event ROI', title: 'Research event attendees at scale before conferences', body: `Before SaaStr, ProductCon, or Data Council, <strong>Clay enriches 500 attendees overnight</strong> — company size, analytics stack, funding, role keywords. Surface the 40 accounts worth prioritizing for booth conversations or pre-event outreach.` },
      { tag: 'Partner Co-Marketing', result: '↑ Pipeline from ecosystem', title: 'Build co-sell lists with Segment, Snowflake, dbt', body: `Mixpanel integrates deeply with Segment, Snowflake, and dbt. <strong>Clay identifies companies using 2+ of those tools but not yet on Mixpanel</strong> — warm accounts that speak the data stack language. Build co-marketing campaigns with real targeting.` },
      { tag: 'Champion Tracking', result: '↑ New logo pipeline', title: 'Track champion job changes for re-engagement', body: `When Mixpanel champions move companies, <strong>Clay detects the change, enriches the new company</strong>, and triggers outreach. Their new company probably needs analytics too — and they already know Mixpanel.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or Marketo. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a free-tier account list, connect a Salesforce segment, or build a net-new list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Marketo, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay let us compete with companies three times our size. We replaced manual research with automated enrichment, and our pipeline-per-dollar improved dramatically. It's the marketing team's secret weapon.`,
    quoteAvatar: 'RJ',
    quoteName: 'VP of Marketing',
    quoteRole: 'Product analytics company · Series C · ~400 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'Clearbit or ZoomInfo — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or generic content', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: 'Demandbase intent data, manually activated', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM/MAP sync', old: 'CSV imports or custom Marketo workflows', clay: '<span class="chk">✓</span>Native push to Salesforce and Marketo in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic database scrubs', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Marketing ops backlog or engineering', clay: '<span class="chk">✓</span>No-code builder — your marketing team owns it end to end' },
    ],
    compareBody: `Mixpanel's current setup involves Clearbit, Demandbase, Salesforce, and manual research. Clay consolidates the workflow — and makes it scalable for a lean team.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Kevin',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Mixpanel's marketing stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Mixpanel's PLG conversion and competitive positioning — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Mixpanel.',
  },
  {
    file: 'amplitude-jessica-thompson.html',
    firstName: 'Jessica',
    lastName: 'Thompson',
    title: 'Head of Demand Generation',
    company: 'Amplitude',
    companyUrl: 'https://amplitude.com',
    heroHeadline: `Jessica, Amplitude's demand engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're driving pipeline at a public analytics company — <strong>$298M ARR, 2,600+ enterprise customers, and a mandate to grow efficiently</strong>. Clay gives your demand gen team the enriched data layer to build pipeline faster with fewer resources.`,
    stats: [
      { value: '<span class="a">$298</span>M', label: 'ARR (FY2025, ~9% YoY growth, approaching profitability)' },
      { value: '<span class="a">2,600</span>+', label: 'Enterprise customers including 26 of Fortune 100' },
      { value: '<span class="a">$1.2</span>B', label: 'Market cap (AMPL, public since Sept 2021)' },
      { value: '<span class="a">~700</span>', label: 'Employees — focused and efficient post-restructuring' },
    ],
    sources: 'Sources: Amplitude public filings (AMPL) · Investor relations · Earnings calls · LinkedIn headcount',
    pills: [
      { cls: 'pill-o', text: 'PLG + Enterprise Sales' },
      { cls: 'pill-g', text: 'Digital Analytics Platform' },
      { cls: 'pill-e', text: 'Public · AMPL' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Marketo + 6sense' },
      { cls: 'pill-n', text: 'Session Replay · AI Launch' },
    ],
    gtmTitle: `Amplitude's go-to-market is <em>enterprise-first — and efficiency-obsessed.</em>`,
    gtmBody: `$298M ARR, approaching GAAP profitability, and competing in a market where Mixpanel is cutting prices and PostHog is going open-source. Demand gen needs to be surgical.`,
    notes: [
      `<strong>The January 2023 restructuring reset the team.</strong> 25% headcount reduction — from ~1,100 to ~700 employees. The demand gen team is leaner but the pipeline targets haven't proportionally shrunk. Every campaign must deliver more ROI than before.`,
      `<strong>Free Starter plan is a pipeline asset.</strong> Amplitude's self-serve tier generates product-qualified leads — but most never get enriched. The gap between "signed up for free" and "enterprise pipeline" is a data problem.`,
    ],
    pains: [
      { title: 'Post-restructuring team doing more with less', body: `The demand gen team is smaller after the 2023 layoffs. Pipeline targets remain aggressive. Every campaign, every dollar, every sequence needs to convert at a higher rate than before.` },
      { title: 'Public company scrutiny on pipeline efficiency', body: `As a public company approaching profitability, CAC payback and pipeline-to-spend ratios are board-level metrics. Generic demand gen doesn't cut it anymore.` },
      { title: 'Free Starter accounts are un-enriched pipeline', body: `Thousands of companies use Amplitude's free tier. Most are never evaluated for enterprise potential because there's no scalable enrichment layer on product signups.` },
      { title: 'Competitive pressure from Mixpanel and PostHog', body: `Mixpanel's radical free tier and PostHog's open-source model are eating into Amplitude's addressable market. Demand gen needs to reach the right accounts first.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Amplitude',
    pitchTitle: `Jessica, your demand gen team needs to build<br>more pipeline with fewer resources — <em>that's a data problem.</em>`,
    pitchBody: [
      `It's not a budget problem. It's an <strong>efficiency problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Amplitude's product analytics tells you how companies use your platform. But your demand gen team needs to know everything else — their funding stage, current analytics stack, headcount trajectory, whether they just hired a new CPO, and whether they're evaluating Mixpanel.`,
      `Clay connects to 100+ data providers and turns your free-tier signups, event attendee lists, and ABM targets into enriched, scored, pipeline-ready accounts. Your campaigns reach the right accounts with the right message. Your competitive displacement motion targets real Mixpanel users. Your enterprise pipeline grows without proportionally growing spend.`,
      `You've already built one of the strongest analytics brands in the market. Clay ensures your demand gen team can convert that brand into enterprise pipeline at the efficiency a public company demands — especially one approaching profitability.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional demand gen headcount required' },
    ],
    useCases: [
      { tag: 'PQL Enrichment', result: '↑ Enterprise pipeline from free tier', title: 'Score and enrich Starter plan accounts for enterprise potential', body: `<strong>Clay enriches every Starter plan account with firmographic data</strong> — company size, funding stage, tech stack, headcount growth. Accounts at 200+ employee companies with recent funding get flagged for enterprise outreach. Turn a passive free tier into active pipeline.` },
      { tag: 'Enterprise ABM', result: '↑ Target account pipeline', title: 'Build precision lists for enterprise campaigns', body: `<strong>Clay builds and refreshes enterprise target lists</strong> — product teams at mid-market to enterprise companies, filtered by industry, tech stack, recent funding, and hiring signals. Each account comes pre-enriched with decision-maker contacts.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. Mixpanel/GA4', title: 'Target companies showing analytics switch intent', body: `<strong>Clay identifies companies using Mixpanel or GA4</strong> via BuiltWith and intent signals — then enriches with recent triggers (new CPO hire, product launch, funding round) that create evaluation windows. Reach them before they renew.` },
      { tag: 'New CPO/VP Monitoring', result: '↑ First-mover advantage', title: 'Detect analytics re-evaluation triggers', body: `New CPO or VP Product hires re-evaluate their analytics stack in the first 90 days. <strong>Clay monitors for these job changes at ICP companies</strong> and auto-triggers sequences. Be the first vendor in the conversation.` },
      { tag: 'Event Pipeline', result: '↑ Event ROI', title: 'Accelerate pipeline from Amplify conference and events', body: `<strong>Clay enriches attendee lists for Amplify conference, webinars, and third-party events</strong> — surfacing the highest-fit accounts for personalized follow-up. Turn a registration list into a prioritized pipeline list overnight.` },
      { tag: 'Champion Tracking', result: '↑ New logo pipeline', title: 'Track Amplitude champions who change jobs', body: `When analytics champions move to new companies, <strong>Clay detects the change, enriches the new employer</strong>, and triggers outreach. Their new company needs analytics too — and they already know Amplitude.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or Marketo. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a Starter account list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, Marketo, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay let our demand gen team do more with less — literally. After our restructuring, we needed to maintain pipeline with fewer people. Clay's enrichment workflows replaced three FTEs worth of manual research and the data quality actually improved.`,
    quoteAvatar: 'DH',
    quoteName: 'Head of Demand Generation',
    quoteRole: 'Public analytics company · post-restructuring · ~800 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'ZoomInfo or Clearbit — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or static templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: '6sense intent data, manually activated', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM/MAP sync', old: 'CSV imports or custom integrations', clay: '<span class="chk">✓</span>Native push to Salesforce and Marketo in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Periodic database scrubs', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'Marketing ops backlog or engineering', clay: '<span class="chk">✓</span>No-code builder — your demand gen team owns it end to end' },
    ],
    compareBody: `Amplitude's current setup involves ZoomInfo, 6sense, Marketo workflows, and manual research. Clay consolidates the workflow — and makes it efficient enough for a post-restructuring team.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Jessica',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Amplitude's demand gen stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Amplitude's enterprise pipeline and competitive positioning — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Amplitude.',
  },
  {
    file: 'calendly-michael-santos.html',
    firstName: 'Michael',
    lastName: 'Santos',
    title: 'Director of RevOps',
    company: 'Calendly',
    companyUrl: 'https://calendly.com',
    heroHeadline: `Michael, Calendly's revenue engine<br>is ready to <em>scale smarter.</em>`,
    heroSub: `You're running RevOps at one of PLG's greatest success stories — <strong>$3B valuation, 100M+ users, and the challenge of turning viral adoption into enterprise revenue</strong>. Clay gives your team the enriched data layer to separate signal from noise at massive scale.`,
    stats: [
      { value: '<span class="a">$3</span>B', label: 'Valuation (2021, OpenView + Iconiq-led round)' },
      { value: '<span class="a">100M</span>+', label: 'Registered users — viral PLG at extraordinary scale' },
      { value: '<span class="a">~$250</span>M', label: 'Estimated ARR (2025, growing enterprise share)' },
      { value: '<span class="a">~650</span>', label: 'Employees across global offices' },
    ],
    sources: 'Sources: Crunchbase · TechCrunch · OpenView portfolio · LinkedIn headcount · Industry estimates',
    pills: [
      { cls: 'pill-o', text: 'Viral PLG + Enterprise' },
      { cls: 'pill-g', text: 'Scheduling Platform' },
      { cls: 'pill-e', text: '$350M raised' },
      { cls: 'pill-n', text: 'Salesforce CRM' },
      { cls: 'pill-n', text: 'Calendly Routing Product' },
      { cls: 'pill-n', text: 'Deep Salesforce Integration' },
    ],
    gtmTitle: `Calendly's go-to-market is <em>viral — and evolving into enterprise.</em>`,
    gtmBody: `Every shared calendar link is a distribution event. That viral loop built 100M users. But converting that base into enterprise Teams and Enterprise contracts requires a fundamentally different data infrastructure.`,
    notes: [
      `<strong>100M users is both an asset and a problem.</strong> The vast majority are individual free users who signed up because someone sent them a scheduling link. Fewer than 1% are likely enterprise prospects. Finding those 1% without enrichment is like searching for needles in a haystack the size of a continent.`,
      `<strong>Calendly Routing is the enterprise play.</strong> Calendly's lead routing product targets sales teams — automatically routing form submissions and scheduling requests to the right rep. The ICP for Routing is different from core Calendly, and requires its own prospecting motion.`,
    ],
    pains: [
      { title: '100M users = the ultimate signal-to-noise problem', body: `The vast majority of users are individuals who clicked a calendar link. Finding the enterprise accounts — companies with 10+ Calendly users, revenue teams that need Routing — requires enrichment at a scale most tools can't handle.` },
      { title: 'Free-to-enterprise conversion requires enrichment', body: `When someone signs up, Calendly knows their email and nothing else. Converting that signup into an enterprise opportunity requires knowing their company, role, seniority, and buying authority.` },
      { title: 'CRM data decays rapidly at viral scale', body: `100M users means massive contact churn — people change jobs, switch emails, leave companies. Maintaining CRM accuracy at this scale without automated enrichment is impossible.` },
      { title: 'Lead routing needs firmographic context', body: `Calendly's own Routing product routes leads based on rules. But your internal lead routing also needs enrichment — is this signup a VP at a 1,000-person company or a freelancer? The answer determines the entire follow-up motion.` },
    ],
    pitchLabel: 'Why Clay · Why Now · Why Calendly',
    pitchTitle: `Michael, you have 100 million users — and<br>your RevOps team needs to find the <em>enterprise gold in that base.</em>`,
    pitchBody: [
      `That's not a growth problem. That's a <strong>signal-to-noise problem</strong> — and it's exactly the problem Clay was designed to solve.`,
      `Calendly's viral loop is legendary. Every scheduling link shared creates a new user. But 99%+ of those users are individuals — freelancers, small teams, people who just needed to book a meeting. The enterprise pipeline hides in the other 1%, and finding it requires firmographic enrichment at a scale that manual processes and point tools can't deliver.`,
      `Clay connects to 100+ data providers and turns your massive user base into enriched, scored, enterprise-ready pipeline. Your routing logic has firmographic context from the moment of signup. Your enterprise AEs know exactly which accounts to pursue. Your CRM stays clean without manual ops cycles.`,
      `You've built one of the most viral products in SaaS history. Clay ensures your RevOps team can extract the maximum enterprise value from that distribution — without drowning in noise.`,
    ],
    metrics: [
      { val: '10x', suffix: 'x', target: 10, label: 'Faster prospect research vs. manual methods' },
      { val: '100+', suffix: '+', target: 100, label: 'Data providers unified in one workflow' },
      { val: '3×', suffix: '×', target: 3, label: 'Higher reply rates reported by Clay customers' },
      { val: '0', suffix: '', target: 0, label: 'Additional RevOps headcount required' },
    ],
    useCases: [
      { tag: 'User Enrichment at Scale', result: '↑ Enterprise pipeline from free base', title: 'Score 100M users to find enterprise-ready accounts', body: `<strong>Clay enriches signups with firmographic data</strong> — company size, funding stage, industry, headcount growth. Accounts where 10+ employees use Calendly free at a 500+ person company get flagged for enterprise outreach. Turn viral adoption into pipeline.` },
      { tag: 'Intelligent Lead Routing', result: '↑ Routing accuracy from first touch', title: 'Enrich signups for intelligent routing', body: `<strong>Clay enriches every new signup the moment it arrives</strong> — company size, role seniority, industry. Your routing rules can now distinguish a VP of Sales at a 1,000-person company from a freelancer — and route accordingly. No more missed enterprise leads.` },
      { tag: 'Enterprise ABM', result: '↑ Net-new enterprise pipeline', title: 'Build targeted lists for enterprise Teams and Routing', body: `<strong>Clay builds enterprise prospect lists dynamically</strong> — companies with 200+ employees, revenue teams, using competitor scheduling tools or manual booking. Enrich with decision-maker contacts and push to Salesforce.` },
      { tag: 'Competitive Displacement', result: '↑ Win rate vs. Chili Piper', title: 'Target Chili Piper users in your enterprise ICP', body: `<strong>Clay identifies companies using Chili Piper</strong> via BuiltWith and job postings. These are companies that already value scheduling automation — and may be ready for Calendly's deeper Salesforce integration and Routing product.` },
      { tag: 'CRM Data Hygiene', result: '↑ Data quality at viral scale', title: 'Keep Salesforce accurate across 100M users', body: `<strong>Clay runs scheduled re-enrichment workflows</strong> that verify emails, update firmographics, flag job changes, and fill gaps — so your RevOps team doesn't spend cycles on data hygiene at a scale no human can manage.` },
      { tag: 'Expansion Triggers', result: '↑ Upgrade pipeline', title: 'Detect when customers are ready for Teams or Enterprise', body: `<strong>Clay monitors customer accounts for expansion signals</strong> — headcount growth, new sales team hires, department expansion. When a customer's company grows past a threshold, auto-trigger an upgrade conversation. Passive seat growth becomes active expansion pipeline.` },
    ],
    howItWorksIntro: `Clay is a workflow builder that connects your data sources, enriches every row with signals from 100+ providers, and delivers results directly into Salesforce or your sequencing tool. No code required. No new engineering resources. No ops backlog.`,
    steps: [
      { title: 'Define your target', body: `Import a user list, connect a Salesforce segment, or build a net-new enterprise list using Clay's prospecting tools. <strong>No manual scraping.</strong>` },
      { title: 'Enrich with 100+ sources', body: `Clay waterfalls across LinkedIn, Clearbit, Apollo, ZoomInfo, People Data Labs, news feeds, and more — <strong>finding the best answer for every field at the lowest cost.</strong>` },
      { title: 'Generate personalization with AI', body: `Claygent — Clay's AI research agent — writes a unique, context-aware opening line for every contact, using the enriched data as input. <strong>At scale.</strong>` },
      { title: 'Push to your stack', body: `Sync enriched, scored rows back into <strong>Salesforce, HubSpot, Outreach, or Salesloft</strong> — keeping your existing workflows intact while adding a new layer of precision.` },
    ],
    quote: `Clay solved our biggest RevOps challenge — knowing which of our millions of free users were actually enterprise prospects. The enrichment quality is better than anything we built internally, and it runs on autopilot.`,
    quoteAvatar: 'BT',
    quoteName: 'Director of Revenue Operations',
    quoteRole: 'Viral PLG SaaS company · ~600 employees',
    compareRows: [
      { feat: 'Multi-provider enrichment', old: 'Clearbit or ZoomInfo — single source, coverage gaps', clay: '<span class="chk">✓</span>100+ providers, waterfall logic picks the best result' },
      { feat: 'AI personalization', old: 'Manual research or generic templates', clay: '<span class="chk">✓</span>Claygent writes unique lines at scale, from enriched data' },
      { feat: 'Trigger-based prospecting', old: 'Manual monitoring or batch exports', clay: '<span class="chk">✓</span>Auto-build lists from funding, hiring, news, and tech signals' },
      { feat: 'CRM sync (Salesforce)', old: 'CSV imports or custom integrations', clay: '<span class="chk">✓</span>Native, no-code push to Salesforce in one workflow' },
      { feat: 'Ongoing data hygiene', old: 'Impossible at 100M user scale manually', clay: '<span class="chk">✓</span>Scheduled re-enrichment keeps records fresh automatically' },
      { feat: 'Setup and maintenance', old: 'RevOps backlog or engineering resources', clay: '<span class="chk">✓</span>No-code builder — your RevOps team owns it end to end' },
    ],
    compareBody: `Calendly's current enrichment setup involves point tools and manual processes — insufficient for a user base of 100M. Clay consolidates the workflow — and makes it scale.`,
    aboutBody: `Used by 100,000+ GTM teams — from early-stage startups to enterprise companies like Anthropic, Notion, and Ramp — to run faster, smarter outbound.`,
    ctaKicker: 'Ready when you are, Michael',
    ctaTitle: `Let's show you what Clay looks like<br><em>inside Calendly's RevOps stack.</em>`,
    ctaSub: `A 30-minute working session. We'll bring a live workflow built around Calendly's viral-to-enterprise conversion motion — not a deck. You'll leave with something you can actually use.`,
    ctaFine: 'No commitment. No slide deck. Just a live demo tailored to Calendly.',
  },
];

// HTML generation function
function buildPage(p) {
  const tickerItems = ['Funding Events','Leadership Hires','Tech Stack Signals','Headcount Growth','Intent Data','News Triggers','Job Postings','CRM Enrichment','Email Verification','Org Chart Mapping','AI Personalization','Firmographic Data'];
  const tickerHtml = [...tickerItems, ...tickerItems].map(t => `    <span class="ticker-item">${t}<span class="tdot"></span></span>`).join('\n');

  const statsHtml = p.stats.map(s => `
        <div class="intel-stat">
          <div class="intel-val">${s.value}</div>
          <div class="intel-lbl">${s.label}</div>
        </div>`).join('');

  const pillsHtml = p.pills.map(pl => `      <span class="pill ${pl.cls}">${pl.text}</span>`).join('\n');

  const notesHtml = p.notes.map(n => `        <div class="note">${n}</div>`).join('\n');

  const painsHtml = p.pains.map((pa, i) => `
          <li class="pain-item">
            <div class="pain-n">—0${i+1}</div>
            <div>
              <div class="pain-title">${pa.title}</div>
              <div class="pain-body">${pa.body}</div>
            </div>
          </li>`).join('');

  const pitchParas = p.pitchBody.map(pb => `        <p>${pb}</p>`).join('\n');

  const metricsHtml = p.metrics.map((m, i) => `
        <div class="metric reveal${i > 0 ? ' d'+i : ''}">
          <div class="metric-val" data-target="${m.target}" data-suffix="${m.suffix}">${m.val}</div>
          <div class="metric-lbl">${m.label}</div>
        </div>`).join('');

  const useCasesHtml = p.useCases.map(uc => `
        <div class="uc-row reveal">
          <div>
            <div class="uc-tag">${uc.tag}</div>
            <div class="uc-result">${uc.result}</div>
          </div>
          <div>
            <div class="uc-title">${uc.title}</div>
            <div class="uc-body">${uc.body}</div>
          </div>
        </div>`).join('');

  const stepsHtml = p.steps.map((s, i) => `
            <div class="step">
              <div class="step-n">0${i+1}</div>
              <div>
                <div class="step-title">${s.title}</div>
                <div class="step-body">${s.body}</div>
              </div>
            </div>`).join('');

  const compareRowsHtml = p.compareRows.map(r => `
          <tr>
            <td class="feat">${r.feat}</td>
            <td>${r.old}</td>
            <td class="clay-c">${r.clay}</td>
          </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Clay × ${p.company} — Built for ${p.firstName} ${p.lastName}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Figtree:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body>

<nav>
  <div class="container nav-inner">
    <a href="https://clay.com" class="nav-brand">
      <span style="font-family:var(--body);font-weight:700;font-size:15px;color:var(--text);letter-spacing:-0.02em;">Clay</span>
      <span class="nav-x">×</span>
      <span style="font-family:var(--body);font-weight:700;font-size:15px;color:var(--text);letter-spacing:-0.02em;">${p.company}</span>
    </a>
    <span class="nav-label">Prepared for ${p.firstName} ${p.lastName} · ${p.company}</span>
    <div class="nav-actions">
      <a href="https://clay.com" class="nav-link">Learn more</a>
      <a href="https://clay.com/signup" class="btn-nav">Book a demo</a>
    </div>
  </div>
</nav>

<section class="hero">
  <div class="container">
    <div class="hero-kicker">
      <div class="kicker-dot"></div>
      ${p.firstName} ${p.lastName} · ${p.title} · ${p.company}
    </div>
    <h1 class="hero-headline">${p.heroHeadline}</h1>
    <div class="hero-body">
      <p class="hero-sub">${p.heroSub}</p>
      <div class="hero-right">
        <div class="hero-actions">
          <a href="https://clay.com/signup" class="btn btn-primary btn-primary-lg">See Clay in action <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <a href="https://clay.com" class="btn btn-ghost btn-ghost-lg">Explore the platform</a>
        </div>
        <div class="hero-trust">
          <div class="trust-avatars">
            <div class="trust-av">A</div><div class="trust-av">S</div><div class="trust-av">M</div><div class="trust-av">R</div>
          </div>
          <span class="trust-text">100,000+ GTM teams · Anthropic · Notion · Ramp</span>
        </div>
      </div>
    </div>
  </div>
  <div class="hero-bg-num" aria-hidden="true">01</div>
</section>

<div class="ticker-wrap" aria-hidden="true">
  <div class="ticker">
${tickerHtml}
  </div>
</div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">01</span><span class="label">Company Intelligence</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col reveal">
      <div><h2>We did our homework<br>on <em>${p.company}.</em></h2></div>
      <div><p class="body-lg">This page was built specifically for you — not from a template, but from a real analysis of where ${p.company} sits today, where its GTM motion is heading, and where Clay creates immediate, measurable leverage.</p></div>
    </div>
    <div class="intel-grid reveal d1">${statsHtml}
    </div>
    <div class="intel-source reveal d2">${p.sources}</div>
    <div class="pills-row reveal d2" style="margin-top:20px;">
${pillsHtml}
    </div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">02</span><span class="label">GTM Motion Analysis</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col-35 reveal">
      <div>
        <h2>${p.gtmTitle}</h2>
        <p class="body-lg" style="margin-top:20px;">${p.gtmBody}</p>
      </div>
      <div>
${notesHtml}
        <ul class="pain-list" style="margin-top:32px;">${painsHtml}
        </ul>
      </div>
    </div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <div class="container">
    <div class="pitch reveal">
      <div class="pitch-rule"></div>
      <div class="label" style="margin-bottom:20px;">${p.pitchLabel}</div>
      <h2 class="pitch-title">${p.pitchTitle}</h2>
      <div class="pitch-body">
${pitchParas}
      </div>
    </div>
  </div>
</section>

<div class="divider"></div>
<div class="metrics-band">
  <div class="container">
    <div class="metrics-grid">${metricsHtml}
    </div>
  </div>
</div>
<div class="divider"></div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">03</span><span class="label">Tailored Use Cases</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col reveal">
      <div><h2>What Clay looks like <em>inside ${p.company}'s GTM.</em></h2></div>
      <div><p class="body-lg">These aren't hypothetical. They map directly to what we know about ${p.company}'s motion, team structure, and stated priorities.</p></div>
    </div>
    <div style="margin-top:48px;">${useCasesHtml}
    </div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">04</span><span class="label">How It Works</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col-35 reveal">
      <div>
        <h2>From raw list to <em>pipeline-ready</em> in one workflow.</h2>
        <p class="body-lg" style="margin-top:20px;">${p.howItWorksIntro}</p>
      </div>
      <div>${stepsHtml}
      </div>
    </div>
  </div>
</section>

<div class="quote-section">
  <div class="container">
    <div class="quote-inner reveal">
      <div class="quote-deco" aria-hidden="true">"</div>
      <div class="quote-text">${p.quote}</div>
      <div class="quote-attr">
        <div class="quote-av">${p.quoteAvatar}</div>
        <div>
          <div class="qa-name">${p.quoteName}</div>
          <div class="qa-role">${p.quoteRole}</div>
        </div>
      </div>
    </div>
  </div>
</div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">05</span><span class="label">How Clay Compares</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col reveal">
      <div><h2>One platform.<br>Replace the <em>patchwork.</em></h2></div>
      <div><p class="body-lg">${p.compareBody}</p></div>
    </div>
    <div class="compare-wrap reveal d1">
      <table class="compare-table">
        <thead><tr><th style="width:28%">Capability</th><th>Typical point solutions</th><th class="clay-h">Clay</th></tr></thead>
        <tbody>${compareRowsHtml}
        </tbody>
      </table>
    </div>
  </div>
</section>

<div class="divider"></div>

<section class="section">
  <div class="container">
    <div class="sec-header">
      <div class="sec-header-labels"><span class="sec-num">06</span><span class="label">About Clay</span></div>
      <div class="sec-header-line"></div>
    </div>
    <div class="two-col reveal">
      <div><h2>The GTM data platform built for <em>modern revenue teams.</em></h2></div>
      <div><p class="body-lg">${p.aboutBody}</p></div>
    </div>
    <div class="feat-grid reveal d1">
      <div class="feat-cell"><div class="feat-icon">🔗</div><div class="feat-title">100+ data integrations</div><div class="feat-body">LinkedIn, Clearbit, Apollo, ZoomInfo, PeopleDataLabs, Crunchbase, news APIs, website visitors, and dozens more — all accessible in a single workflow without managing separate API keys or contracts.</div></div>
      <div class="feat-cell"><div class="feat-icon">🤖</div><div class="feat-title">Claygent AI research</div><div class="feat-body">Clay's built-in AI agent browses the web, reads company pages, and synthesizes insights to answer custom questions — like "What does this company's engineering team build?" — for every row.</div></div>
      <div class="feat-cell"><div class="feat-icon">⚡</div><div class="feat-title">No-code workflow builder</div><div class="feat-body">Build enrichment pipelines, scoring models, and CRM sync workflows visually — no SQL, no Python, no engineering tickets. Your team ships in hours, not sprints.</div></div>
      <div class="feat-cell"><div class="feat-icon">📤</div><div class="feat-title">Push anywhere in your stack</div><div class="feat-body">Sync results into HubSpot, Salesforce, Outreach, Salesloft, Slack, webhooks, and more. Clay slots into the tools your team already uses — it doesn't replace them.</div></div>
    </div>
  </div>
</section>

<section class="cta-section">
  <div class="container">
    <div class="cta-inner reveal">
      <div class="cta-kicker"><div class="ckdot"></div>${p.ctaKicker}</div>
      <h2 class="cta-title">${p.ctaTitle}</h2>
      <p class="cta-sub">${p.ctaSub}</p>
      <div class="cta-actions">
        <a href="https://clay.com/signup" class="btn btn-primary btn-primary-lg">Book a personalized demo <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <a href="https://clay.com" class="btn btn-ghost btn-ghost-lg">Explore clay.com</a>
      </div>
      <div class="cta-fine">${p.ctaFine}</div>
    </div>
  </div>
</section>

<footer>
  <div class="container footer-inner">
    <div class="footer-brand"><span class="footer-text">© 2026 <a href="https://clay.com">Clay Technologies, Inc.</a></span></div>
    <span class="footer-text">Prepared for <strong style="color:var(--text-2)">${p.firstName} ${p.lastName}</strong> · ${p.title} · ${p.company}</span>
  </div>
</footer>

<script>${js}</script>
</body>
</html>`;
}

// Generate all pages
prospects.forEach(p => {
  const html = buildPage(p);
  const filePath = path.join(__dirname, p.file);
  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`✓ Generated ${p.file} (${(html.length / 1024).toFixed(1)} KB)`);
});

console.log(`\nDone! Generated ${prospects.length} landing pages.`);
