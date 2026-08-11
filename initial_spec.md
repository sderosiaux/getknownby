# KnownBy (`getknownby.com`) - Initial Product Spec

Status: Initial landing page PRD
Date: 2026-08-10
Primary goal: Validate demand before product implementation
Audience: Head of Marketing, hands-on CMO, founder
Category: B2B Influence Platform
Core technology concept: B2B Influence Graph

## 1. Product thesis

KnownBy helps B2B companies find the people their market actually trusts.

The first problem is not campaign management.

The first problem is knowing who already influences the exact people a company wants to reach.

Many valuable B2B voices do not call themselves influencers.

They can be engineers, consultants, operators, founders, speakers, researchers, or open-source contributors.

KnownBy maps these people across topics, audiences, companies, and platforms.

KnownBy then helps brands build relationships with them.

The product can later manage outreach, programs, contracts, rewards, tracking, and payments.

KnownBy must connect with existing business systems.

It must not become another spreadsheet or isolated CRM.

## 2. Core promise

Primary headline:

> Find the people your market actually trusts.

Supporting promise:

KnownBy finds independent experts and practitioners who already influence your buyers.

It maps authority across LinkedIn, YouTube, GitHub, newsletters, podcasts, and other public sources.

It helps teams contact, organize, track, and reward these relationships over time.

## 3. Target customer

Primary buyers:

- Head of Marketing
- Hands-on CMO at a smaller B2B company
- Founder running marketing directly

Secondary future buyers:

- Developer Marketing
- DevRel leaders
- Partnerships leaders
- Community leaders
- Product Marketing

The first landing page must speak to the primary buyers.

## 4. Core user problem

A B2B marketer can define a target audience.

They still struggle to answer these questions:

- Who does this audience already trust?
- Which independent people reach this audience?
- Which people have real authority on the right topics?
- Which people reach employees at target accounts?
- Which names are not obvious industry celebrities?
- Which people are independent from competitors and vendors?
- Who can become a long-term partner?
- How do we contact and manage these people?
- How do we avoid spreadsheets, inbox fragments, and disconnected tools?
- How do we track both direct results and long-term brand effects?
- How do we reward people who already earn good salaries?

Existing tools often solve only one part.

Teams still combine search, LinkedIn, email, spreadsheets, contracts, payments, and CRM records manually.

## 5. Product principles

### 5.1 B2B only

Design the product for B2B influence.

Do not optimize for consumer creators.

Do not center Instagram or TikTok style creator workflows.

### 5.2 Find people who do not call themselves influencers

Index relevant public profiles automatically.

Do not require people to join before brands can discover them.

Allow people to claim their profile later.

### 5.3 Relationship first, campaign second

Treat the Brand <-> Person relationship as the primary record.

Allow one person to join several programs over time.

Keep history across outreach, meetings, contracts, content, rewards, and results.

### 5.4 Independent voices matter

Help brands exclude competitor and vendor employees.

Help brands find practitioners and independent experts.

Support a "Hide obvious names" concept.

### 5.5 Cross-system graph

Model influence across systems, not one social network.

Core graph:

Person x Topic x Audience x Company x Independence x Authority

Possible future edges include:

- PERSON_WRITES_ABOUT_TOPIC
- PERSON_FOLLOWED_BY_PERSON
- PERSON_WORKS_AT_COMPANY
- PERSON_SPEAKS_AT_EVENT
- PERSON_MAINTAINS_PROJECT
- PERSON_APPEARS_ON_PODCAST
- PERSON_PUBLISHES_ON_PLATFORM
- AUDIENCE_WORKS_AT_COMPANY
- BRAND_HAS_RELATIONSHIP_WITH_PERSON

### 5.6 Integrate with existing systems

KnownBy must connect to the tools teams already use.

Do not ask teams to copy existing data manually.

Planned systems include:

- HubSpot
- Salesforce
- Gmail
- Outlook
- Google Calendar
- Outlook Calendar
- Slack
- Microsoft Teams
- Google Analytics
- Product analytics systems
- DocuSign
- Contract systems
- Stripe
- Payment systems
- LinkedIn
- YouTube
- GitHub
- Substack
- X

The landing page must clearly label these as planned integrations.

### 5.7 Reward relationships, not only posts

Support money.

Support non-cash rewards.

Future reward types can include:

- Private events
- Invite-only dinners
- Early product access
- Advisory roles
- Speaking opportunities
- Conference access
- Travel support
- Introductions
- Research access
- Private communities
- Product credits
- Direct compensation

### 5.8 Be honest about attribution

Track direct metrics when data exists.

Do not claim fake revenue precision.

Show both measurable impact and unattributed influence.

B2B trust often grows before a lead appears.

## 6. Landing page goal

The landing page has one primary goal:

Capture email addresses from qualified visitors who want early access.

Do not build the actual product yet.

Do not require company name.

Do not require job title.

Do not require a survey before waitlist signup.

Keep one required field:

Email address.

Track source data automatically when possible.

## 7. Landing page success criteria

Primary metric:

- Visitor-to-email conversion rate

Secondary metrics:

- Hero CTA click rate
- Demo search interaction rate
- Scroll depth
- Integration section view rate
- Final CTA conversion rate
- Organic search impressions
- Organic search clicks
- Branded search growth
- Referral traffic
- Returning visitors

Do not define product demand from traffic alone.

Look for qualified B2B signups and repeated organic discovery.

## 8. Brand

Name:

KnownBy

Domain:

getknownby.com

Category descriptor:

B2B Influence Platform

Technology descriptor:

B2B Influence Graph

Primary tagline:

Find the people your market actually trusts.

Do not use "influencer marketplace" as the main category.

Use "B2B influencer marketing" in SEO copy where useful.

## 9. Landing page information architecture

Build one main page at `/`.

Add a minimal `/blog` scaffold for future SEO content.

Add `/privacy`.

Add `/terms` only if needed before public launch.

The homepage sections must follow this order.

### 9.1 Header

Left:

KnownBy wordmark

Right:

- How it works
- Influence Graph
- Integrations
- Early access button

Keep the header simple.

Use a sticky header after scrolling.

### 9.2 Hero

Headline:

> Find the people your market actually trusts.

Subheadline:

> KnownBy discovers the independent experts and practitioners who already influence your buyers across LinkedIn, YouTube, GitHub, newsletters, podcasts, and more.

Primary CTA:

> Get early access

Email field placeholder:

> you@company.com

Microcopy:

> Product updates only. No spam.

Add a small descriptor above the headline:

> The B2B Influence Platform

Add a visual search concept under the CTA.

Use this sample query:

> Platform engineers working with Kafka at large US companies.

Show filters:

- Independent
- Practitioners
- OSS contributors
- Consultants
- Exclude vendors
- Exclude competitors
- Hide obvious names

Show three synthetic profile results.

Clearly label the data as demo data.

Each result card can show:

- Name
- Current role
- Main topics
- Authority score
- Audience fit
- Independence score
- Target-account reach
- LinkedIn audience
- GitHub activity
- Short "Why this person matches" explanation

Do not imply that the search is live.

### 9.3 Problem section

Title:

> Your best market voices are usually not influencers.

Body:

Explain that respected B2B people already shape buying decisions.

Explain that many of them never join creator marketplaces.

Explain that teams currently find them through manual research.

Explain that campaign work then moves into email, spreadsheets, contracts, and payment tools.

End with:

> KnownBy starts with the audience, not the follower count.

### 9.4 How it works

Use five steps.

#### Step 1: Define your audience

Example:

> Staff+ Platform Engineers working with Kafka at US enterprises.

Explain that teams define roles, companies, topics, regions, and exclusions.

#### Step 2: Find the hidden voices

Show independent experts, practitioners, consultants, speakers, and OSS contributors.

Rank people by audience fit, topic authority, company reach, and independence.

Include the "Hide obvious names" concept.

#### Step 3: Start the relationship

Select people.

Prepare outreach.

Invite people who never joined KnownBy.

Let invited people claim their profile.

Support product tests, advisory sessions, events, research, webinars, and content programs.

#### Step 4: Run and track every relationship

Track stages such as:

Discovered -> Contacted -> Interested -> Testing -> Contracted -> Active -> Published -> Rewarded -> Long-term partner

Keep one relationship history across many programs.

#### Step 5: Reward what matters

Support direct payments.

Support non-cash rewards.

Show examples such as private events, early access, advisory roles, conference access, and introductions.

### 9.5 Influence Graph section

Title:

> Search the market, not a creator database.

Explain the core graph:

Person x Topic x Audience x Company x Independence x Authority

Show a visual graph with nodes for:

- People
- Topics
- Companies
- Platforms
- Audiences

Show sample relationships.

Do not create a dense technical graph.

Keep the visual easy to scan.

Include this statement:

> The best person for your market might have 8,000 followers, three major conference talks, strong GitHub authority, and the exact buyers you want.

Add these product concepts:

- Cross-platform authority
- Target-company penetration
- Audience seniority
- Topic credibility
- Independent voice detection
- Vendor and competitor exclusion
- Audience overlap
- Emerging voice detection

### 9.6 Integrations section

Title:

> Built to fit the tools you already use.

Supporting text:

> KnownBy connects the relationship to your CRM, inbox, calendar, analytics, contracts, and payments.

Show grouped planned integrations.

CRM:
- HubSpot
- Salesforce

Email and calendar:
- Gmail
- Outlook
- Google Calendar
- Outlook Calendar

Team:
- Slack
- Microsoft Teams

Measurement:
- Google Analytics
- Product analytics

Contracts and payments:
- DocuSign
- Stripe

Influence sources:
- LinkedIn
- YouTube
- GitHub
- Substack
- X

Do not imply that any integration exists today. (Decision 2026-08-11: no
"Planned integrations" badge — the future tense in the section copy carries
the planned status without visual noise.)

### 9.7 Relationships and rewards section

Title:

> Build relationships people want to keep.

Explain that B2B experts often have strong careers and good salaries.

Explain that money alone does not create a good long-term relationship.

Show reward cards:

- Money
- Access
- Status
- Network
- Experiences
- Career value

Give examples under each card.

Keep the wording respectful.

Do not describe experts as inventory.

### 9.8 Measurement section

Title:

> Measure what you can. Keep the rest honest.

Show five measurement groups.

Content:
- Views
- Engagement
- Comments
- Shares
- Watch time

Audience:
- Target roles
- Seniority
- Target accounts
- New relevant followers

Traffic:
- Visits
- Signups
- Demo requests

Pipeline:
- CRM contacts
- Opportunities
- Self-reported attribution

Brand:
- Mentions
- Branded search
- Topic association
- Share of voice

Add:

> Some B2B influence appears later through direct traffic, branded search, referrals, or sales conversations.

Add:

> KnownBy separates known impact from unattributed influence.

### 9.9 Differentiation section

Title:

> Not another influencer database.

Use a comparison table.

Columns:

- Traditional influencer database
- KnownBy

Rows:

Discovery source:
- Joined creators and social profiles
- Public cross-system market graph

Primary unit:
- Creator
- Brand <-> Person relationship

Best for:
- Sponsored content
- Long-term B2B authority programs

Audience matching:
- Followers and engagement
- Roles, companies, topics, authority, independence

Vendor exclusion:
- Limited
- Core filter

Unclaimed profiles:
- Often unavailable
- Discoverable before claim

Integrations:
- Campaign tools
- CRM, email, calendar, analytics, contracts, payments

Rewards:
- Mostly money
- Money plus access, network, status, and experiences

Attribution:
- Campaign metrics
- Direct metrics plus honest dark-funnel tracking

### 9.10 Final CTA

Headline:

> Find out who your market already trusts.

Supporting text:

> KnownBy is coming soon. Join the early access list.

Email field:

Required.

Button:

> Get early access

Success message:

> You are on the list.

Do not add a second form field.

### 9.11 Footer

Include:

- KnownBy
- getknownby.com
- B2B Influence Platform
- Blog
- Privacy
- Contact placeholder
- Copyright

## 10. Visual direction

Use a clean B2B SaaS design.

Prefer a light background.

Use strong typography.

Use one restrained accent color.

Use neutral surfaces for cards.

Use subtle graph lines and nodes.

Use photorealistic AI-generated imagery of people to create empathy and
aspiration (decision updated 2026-08-11): creators streaming, engineers
writing, speakers on stage, private dinners, rooftop events. All people
are fictional; synthetic demo profiles remain clearly labeled as such.

Avoid stock photos.

Avoid Instagram-like gradients.

Avoid creator economy visual clichés.

Use small product mockups built with HTML and CSS.

Use SVG for the Influence Graph visual.

Keep animations subtle.

Respect reduced-motion settings.

## 11. Interaction design

The page must work well on mobile.

The search demo can accept text.

The demo must not call an external search service.

When users submit the demo query, show predefined synthetic results.

Keep the interaction fast.

Allow users to edit the sample query.

Do not claim real search results.

The waitlist form must work from the hero and final CTA.

Both forms must use the same external endpoint.

Show inline validation.

Disable duplicate submits during requests.

Show a clear success state.

## 12. SEO

The site must support organic discovery from day one.

### Homepage title

KnownBy | B2B Influencer Marketing and Influence Graph

### Meta description

Find the independent experts and practitioners your B2B buyers already trust. Discover, contact, track, and reward the people shaping your market.

### Primary search themes

- B2B influencer marketing
- B2B influencer marketing platform
- B2B influencer marketing software
- find B2B influencers
- find LinkedIn influencers
- B2B creator marketing
- B2B creator partnerships
- industry experts
- B2B influence graph
- LinkedIn influencer marketing
- B2B thought leader marketing

### Technical SEO requirements

Set a canonical URL.

Generate `sitemap.xml`.

Generate `robots.txt`.

Add Open Graph metadata.

Add X card metadata.

Add WebSite structured data.

Add Organization structured data.

Do not publish fake review markup.

Do not publish fake customer logos.

Do not publish fake user counts.

### Future SEO content architecture

Create future routes such as:

- `/b2b-influencer-marketing`
- `/b2b-influencer-marketing-platform`
- `/find-b2b-influencers`
- `/find-linkedin-influencers`
- `/find-industry-experts`
- `/influencers/kafka`
- `/influencers/cybersecurity`
- `/influencers/devops`
- `/influencers/platform-engineering`
- `/influencers/artificial-intelligence`
- `/compare/favikon`
- `/compare/limelight`
- `/compare/creatoriq`
- `/guides/b2b-influencer-marketing`
- `/guides/how-to-find-b2b-influencers`
- `/guides/b2b-influencer-marketing-roi`

Do not build all routes now.

Create the blog structure so these pages can be added later.

Use MDX or Markdown for blog content.

## 13. Initial content strategy

The first future articles can include:

1. What Is B2B Influencer Marketing?
2. How to Find B2B Influencers Who Are Not Creators
3. How to Find Independent LinkedIn Experts in Your Market
4. B2B Influencer Marketing vs Developer Relations
5. How to Measure B2B Influencer Marketing
6. Why Follower Count Fails in B2B
7. How to Build a B2B Influencer Program
8. How to Reward B2B Experts Without Only Paying for Posts
9. The B2B Dark Funnel and Influencer Marketing
10. How to Find the People Your Buyers Already Trust

Future programmatic content can include ranked expert pages.

Do not publish rankings until the graph data can support them.

## 14. Technical stack

Use:

- Next.js
- App Router
- TypeScript
- Tailwind CSS
- Server Components by default
- Client Components only for interactive elements
- Zod for server-side email validation

Avoid a large component library.

Use semantic HTML.

Use inline SVG or local SVG components.

Keep dependencies small.

## 15. Waitlist storage (decision updated 2026-08-11: external service, fully static site)

The site is a fully static export. There is no backend and no database.

Both forms POST JSON to one external form endpoint (Formspree, Tally,
Buttondown, or similar), configured via `NEXT_PUBLIC_WAITLIST_ENDPOINT`.

Request body:

```json
{
  "email": "person@company.com",
  "source": "hero"
}
```

Normalize the email to lowercase before sending.

Deduplication and storage are the external service's job.

Do not store IP addresses.

Do not store unnecessary personal data.

## 16. Analytics

Add one analytics adapter.

Use Google Analytics 4 first.

Keep analytics calls behind one local helper.

Track:

- `hero_waitlist_submit`
- `final_waitlist_submit`
- `waitlist_success`
- `waitlist_error`
- `demo_search_submit`
- `demo_result_view`
- `integration_section_view`
- `influence_graph_section_view`

Capture UTM parameters for waitlist submissions.

Prepare the code so PostHog can replace or complement GA4 later.

Do not require PostHog now.

## 17. Environment variables

Support:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WAITLIST_ENDPOINT`
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`

Create `.env.example`.

Do not commit secrets.

## 18. Suggested repository structure

```text
/
├─ app/
│  ├─ api/
│  │  └─ waitlist/
│  │     └─ route.ts
│  ├─ blog/
│  │  └─ page.tsx
│  ├─ privacy/
│  │  └─ page.tsx
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ robots.ts
│  └─ sitemap.ts
├─ components/
│  ├─ header.tsx
│  ├─ hero.tsx
│  ├─ waitlist-form.tsx
│  ├─ search-demo.tsx
│  ├─ problem-section.tsx
│  ├─ how-it-works.tsx
│  ├─ influence-graph.tsx
│  ├─ integrations.tsx
│  ├─ rewards.tsx
│  ├─ measurement.tsx
│  ├─ differentiation.tsx
│  ├─ final-cta.tsx
│  └─ footer.tsx
├─ content/
│  └─ blog/
├─ lib/
│  ├─ analytics.ts
│  ├─ waitlist.ts
│  └─ validation.ts
├─ public/
│  └─ brand/
├─ .env.example
├─ .gitignore
├─ initial_spec.md
└─ README.md
```

## 19. Performance requirements

Target Lighthouse scores above 90 for:

- Performance
- Accessibility
- Best Practices
- SEO

Keep the homepage JavaScript small.

Lazy-load noncritical client code.

Do not ship a graph visualization library for the landing page.

Use SVG and CSS instead.

Optimize fonts.

Avoid layout shifts.

## 20. Accessibility requirements

Use one H1.

Use logical heading order.

Label every form field.

Support keyboard navigation.

Show visible focus states.

Use sufficient contrast.

Respect reduced-motion preferences.

Add accessible names to icon-only controls.

Do not rely on color alone.

## 21. Privacy and trust

Create a short privacy page.

Explain that KnownBy stores waitlist emails.

Explain the purpose of the collection.

Provide a contact placeholder for removal requests.

Do not claim current integrations.

Do not claim current customers.

Do not claim current graph coverage.

Do not claim current creator counts.

Do not present synthetic profiles as real people.

## 22. Landing page tone

Use short sentences.

Use direct language.

Avoid creator economy jargon.

Avoid hype.

Avoid fake certainty.

Use "experts", "practitioners", "voices", and "people" more than "influencers".

Use "B2B influencer marketing" where SEO requires it.

Keep the brand language closer to reputation, trust, authority, and relationships.

## 23. Non-goals for this implementation

Do not implement real influencer discovery.

Do not scrape LinkedIn.

Do not scrape other platforms.

Do not implement profile claiming.

Do not implement authentication.

Do not implement CRM integrations.

Do not implement payments.

Do not implement contracts.

Do not implement real campaign management.

Do not implement a graph database.

Do not implement ranking algorithms.

Do not implement a marketplace.

Do not create an admin dashboard unless needed to inspect local waitlist submissions.

## 24. Future product model

Document the future system in the repository.

Do not build it now.

### Core entities

- Brand
- User
- Person
- ClaimedProfile
- Topic
- Audience
- Company
- Platform
- Relationship
- Program
- Campaign
- Outreach
- Deliverable
- Contract
- Reward
- Payment
- Metric
- AttributionEvent
- Integration

### Core relationship pipeline

- Discovered
- Contacted
- Interested
- Testing
- Negotiating
- Contracted
- Active
- Published
- Rewarded
- Long-term partner

### Program types

- Product testing
- Advisory
- Research
- Webinar
- Event
- Sponsored technical content
- Newsletter
- Podcast
- Ambassador program
- Long-term partnership

## 25. Future ranking concept

Do not implement this score now.

Document it for later product work.

Possible B2B Influence Score inputs:

- Audience fit
- Topic authority
- Audience seniority
- Target-company penetration
- Engagement quality
- Independence
- Publishing consistency
- Cross-platform presence
- Career credibility
- Vendor bias
- Audience overlap
- Emerging voice score

The product must explain rankings.

Avoid one unexplained magic number.

## 26. Future claim flow

A person can appear before signup.

A brand can invite an unclaimed person.

The person receives a private link.

The person can review the offer.

The person can claim their profile.

The person can correct selected profile fields.

The person can define partnership preferences.

Future preferences can include:

- Product testing
- Advisory calls
- Sponsored technical content
- Webinars
- Events
- Research
- Long-term partnerships
- Promotional posts

The person can define accepted reward types.

## 27. Future integration model

Treat KnownBy as a relationship layer.

Do not replace systems of record.

Examples:

HubSpot:
- Sync people
- Match accounts
- Link opportunities
- Record known touchpoints

Gmail:
- Send or log outreach
- Link replies to relationship records

Google Calendar:
- Link meetings and events

Slack:
- Notify internal teams about replies and actions

Google Analytics:
- Link known traffic and conversions

DocuSign:
- Send and store agreement status

Stripe:
- Pay direct monetary rewards

LinkedIn, YouTube, GitHub, Substack, X:
- Observe public publishing and authority signals

## 28. Acceptance criteria for the landing page

The implementation is complete when:

1. The homepage loads locally with one command.
2. The hero explains KnownBy within five seconds.
3. The primary CTA captures one email address.
4. The final CTA uses the same external waitlist endpoint.
5. The build produces a fully static site (no server, no database).
6. The external endpoint is configurable via one environment variable.
7. Duplicate emails return a success state.
8. The page shows the synthetic search demo.
9. (Removed 2026-08-11: no synthetic-data disclaimers anywhere on the
   landing page, per product decision. The privacy page still notes that
   demo profiles are fictional.)
10. The page explains the Influence Graph.
11. The page explains independent and non-vendor discovery.
12. The page explains relationship management.
13. The page explains cash and non-cash rewards.
14. The page shows planned integrations.
15. The page explains direct and dark-funnel measurement.
16. The page includes metadata, sitemap, and robots.
17. The page includes a privacy page.
18. The page works on mobile.
19. The page supports keyboard navigation.
20. The repository contains this file as `initial_spec.md`.

## 29. Codex implementation order

Follow this order.

1. Initialize the Next.js project.
2. Add TypeScript and Tailwind.
3. Add the global layout and metadata.
4. Build the header.
5. Build the hero.
6. Build the reusable waitlist form.
7. Build the waitlist API route.
8. Add local JSONL storage.
9. Add optional Supabase storage.
10. Build the synthetic search demo.
11. Build the problem section.
12. Build the five-step flow.
13. Build the Influence Graph SVG.
14. Build the integrations section.
15. Build the rewards section.
16. Build the measurement section.
17. Build the comparison section.
18. Build the final CTA.
19. Build the footer.
20. Add the privacy page.
21. Add the blog scaffold.
22. Add analytics events.
23. Add sitemap and robots.
24. Test responsive behavior.
25. Test keyboard navigation.
26. Run Lighthouse.
27. Fix major performance and accessibility issues.
28. Update README with local setup.
29. Keep this file unchanged unless product decisions change.

## 30. README requirements

Document:

- Product name
- Local setup
- Required Node version
- Install command
- Development command
- Production build command
- Environment variables
- Local waitlist storage behavior
- Analytics setup
- Project structure
- Deployment notes

## 31. Final build rule

Optimize for learning, not completeness.

The landing page must make the product idea feel real.

The waitlist must work.

The SEO foundation must exist.

Everything else can wait.
