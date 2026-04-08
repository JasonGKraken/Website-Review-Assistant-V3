import React, { useMemo, useState } from "react";

const RULES = {
  headline: {
    title: "Clarify the homepage message above the fold",
    why: "Homepage messaging should quickly say who the firm serves, what it does, and why it matters. When this is vague, visitors may bounce before exploring further.",
    recommendation:
      "Rewrite the hero to make audience, service, and outcome visible in the first scan. Keep the main headline concise and more client-centered.",
    severity: "high",
    talking:
      "The first screen should explain the niche and value more clearly.",
  },
  cta: {
    title: "Strengthen the primary CTA strategy",
    why: "Lead generation improves when there is one clear next step above the fold and repeated naturally throughout the page.",
    recommendation:
      "Use one strong primary CTA like Book a Consultation or Get the Retirement Checklist and reinforce it in key sections.",
    severity: "high",
    talking:
      "The next step is not obvious enough for visitors who are ready to engage.",
  },
  lead: {
    title: "Add higher-value lead capture",
    why: "A site usually will not generate consistent leads without something valuable for visitors to exchange their contact information for.",
    recommendation:
      "Add a lead magnet, webinar registration, checklist, gated guide, or consultation offer tied to the firm’s target audience.",
    severity: "medium",
    talking:
      "We should give prospects something useful to say yes to, not only a contact form.",
  },
  design: {
    title: "Modernize the visual packaging",
    why: "Older layouts can make a site feel flat, template-driven, or less credible even when the actual services are strong.",
    recommendation:
      "Improve spacing, hierarchy, imagery, card treatments, section contrast, and consistency across pages.",
    severity: "medium",
    talking:
      "The content is workable, but the presentation needs a more current and intentional feel.",
  },
  mobile: {
    title: "Improve the mobile reading experience",
    why: "Long text blocks, cramped spacing, and weak tap targets reduce usability on phones and can hurt conversion.",
    recommendation:
      "Shorten copy, tighten section order, and prioritize mobile-first CTA placement and spacing.",
    severity: "medium",
    talking:
      "We should review this page as a phone experience, not only a desktop page.",
  },
  seo: {
    title: "Increase SEO and AI visibility",
    why: "Weak headings, generic metadata, and missing local relevance make the site harder to discover organically.",
    recommendation:
      "Use clearer heading structure, stronger meta descriptions, local keywords, image alt text, and Google tracking tools where needed.",
    severity: "medium",
    talking:
      "There is room to improve discoverability without rebuilding the whole site.",
  },
  content: {
    title: "Make content easier to scan",
    why: "Visitors skim. Large text blocks and weak hierarchy make it harder to understand the offer quickly.",
    recommendation:
      "Use shorter paragraphs, stronger headers, bullets, visual grouping, and better section framing.",
    severity: "medium",
    talking:
      "We can keep the message but package it in a much more readable way.",
  },
  trust: {
    title: "Surface more trust and credibility signals",
    why: "Visitors often look for proof points before taking action, especially on financial advisor sites.",
    recommendation:
      "Highlight credentials, affiliations, testimonials, case studies, awards, reviews, or other proof points more prominently.",
    severity: "low",
    talking:
      "A few stronger trust cues could help visitors feel more confident sooner.",
  },
  traffic: {
    title: "Support the site with traffic drivers",
    why: "A website is only one part of the lead-generation system. SEO, content, and social channels are often needed to drive qualified traffic first.",
    recommendation:
      "Pair the refresh with a traffic plan: regular blog content, social distribution, and platform tracking through Analytics and Search Console.",
    severity: "low",
    talking:
      "The site can improve, but it also needs better traffic support around it.",
  },
};

const DEMO_FORM = {
  clientName: "Torimax Financial Group",
  url: "https://www.torimaxfinancialgroup.com",
  location: "Canyon Lake, CA",
  audience: "Pre-retirees and retirees",
  goal: "Generate leads",
  objective: "Refresh homepage and improve conversion",
  siteAge: 6,
  scope: "refresh",
  contentStatus: "Needs selective content updates",
  trafficPlan: "Light social + occasional blog posts",
  stylePreference: "Clean + professional",
  notes:
    "Above-the-fold space feels underused. CTA is not strong enough. Homepage sections need clearer visual packaging. Blog area is long. Refresh should focus on messaging, CTA, and readability first.",
  checks: ["headline", "cta", "design", "content", "seo", "mobile", "lead"],
};

function severityWeight(severity) {
  if (severity === "high") return 11;
  if (severity === "medium") return 7;
  return 4;
}

function severityClass(severity) {
  if (severity === "high") return "is-high";
  if (severity === "medium") return "is-medium";
  return "is-low";
}

function buildAnalysis(form) {
  const selected = [...form.checks];

  if (form.goal === "Generate leads") {
    if (!selected.includes("lead")) selected.push("lead");
    if (!selected.includes("cta")) selected.push("cta");
    if (!selected.includes("traffic")) selected.push("traffic");
  }

  if (
    form.trafficPlan === "Minimal or no traffic support" &&
    !selected.includes("traffic")
  ) {
    selected.push("traffic");
  }

  if (Number(form.siteAge) >= 5 && !selected.includes("design")) {
    selected.push("design");
  }

  const issues = [...new Set(selected)]
    .map((key) => ({ key, ...RULES[key] }))
    .sort((a, b) => severityWeight(b.severity) - severityWeight(a.severity));

  let score = 95;
  for (const issue of issues) {
    score -= severityWeight(issue.severity);
  }
  if (form.scope === "redesign") score -= 3;
  score = Math.max(34, score);

  const counts = {
    high: issues.filter((issue) => issue.severity === "high").length,
    medium: issues.filter((issue) => issue.severity === "medium").length,
    low: issues.filter((issue) => issue.severity === "low").length,
  };

  let pathTitle = "Refresh path";
  let pathText =
    "Keep this in a refresh workflow. Prioritize homepage messaging, stronger CTA placement, content readability, and mobile cleanup first. Use examples, mockups, and a scoped estimate of hours to move efficiently.";
  let summary = "Refresh candidate with several high-impact improvements.";

  if (Number(form.siteAge) >= 5 || form.scope === "redesign") {
    pathTitle = "Redesign recommendation";
    pathText =
      "This looks more like a redesign candidate. Based on internal guidance, older sites or broader branding and messaging changes should move into a redesign conversation so the new build can be scoped separately from the live site.";
    summary = "Likely redesign candidate based on site age, scope, or broader business change.";
  } else if (form.scope === "unsure") {
    pathTitle = "Consultation path";
    pathText =
      "The client is not fully sure what they need yet. Book a recommendation call first, review goals and examples they like, and then decide whether this stays a refresh or moves into redesign scope.";
    summary = "Good candidate for a recommendation call before the final path is decided.";
  }

  return { score, counts, issues, pathTitle, pathText, summary };
}

function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function ExampleCard({ title, note, beforeSrc, afterSrc }) {
  return (
    <article className="example-card">
      <header>
        <strong>{title}</strong>
        <span>Before / After</span>
      </header>
      <img src={beforeSrc} alt={`${title} before`} />
      <img src={afterSrc} alt={`${title} after`} />
      <p>{note}</p>
    </article>
  );
}

export default function App() {
  const [form, setForm] = useState(DEMO_FORM);
  const analysis = useMemo(() => buildAnalysis(form), [form]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function updateChecks(key) {
    setForm((current) => {
      const exists = current.checks.includes(key);
      return {
        ...current,
        checks: exists
          ? current.checks.filter((item) => item !== key)
          : [...current.checks, key],
      };
    });
  }

  function loadDemo() {
    setForm(DEMO_FORM);
  }

  return (
    <div className="app-shell">
      <section className="hero">
        <div className="container">
          <div className="hero-topbar">
            <div className="brand-lockup">
              <img src="/snappy-logo.png" alt="Snappy Kraken logo" />
              <div>
                <p>Hack-a-thon Prototype</p>
                <h1>Website Review Assistant</h1>
              </div>
            </div>
            <div className="hero-chip">Support + CX + Onboarding + Sales</div>
          </div>

          <div className="hero-grid">
            <div>
              <h2>
                Review advisor websites faster, more consistently, and with clearer next steps.
              </h2>
              <p className="hero-copy">
                This React prototype turns your SOPs, best-practice guides, support
                articles, refresh recaps, and before-and-after examples into a practical
                website review workflow. It helps teams recommend a refresh,
                redesign, or consultation path and then produces issues, talking
                points, and next steps.
              </p>
              <div className="hero-pills">
                <span>Refresh vs redesign logic</span>
                <span>Rules-based review output</span>
                <span>Lead-gen and SEO guidance</span>
                <span>Recap-ready talking points</span>
              </div>
            </div>

            <div className="stats-grid">
              <StatCard value="30+" label="training files used" />
              <StatCard value="8" label="review signals surfaced" />
              <StatCard value="1" label="single-call prototype workflow" />
            </div>
          </div>
        </div>
      </section>

      <main className="container main-grid">
        <section className="panel intake-panel">
          <div className="section-heading">
            <h3>Review intake</h3>
            <p>
              Based on the refresh vs redesign SOP, internal website review guidance,
              recap emails, and website best-practice standards.
            </p>
          </div>

          <div className="form-grid">
            <div>
              <label htmlFor="clientName">Client name</label>
              <input id="clientName" name="clientName" value={form.clientName} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="url">Website URL</label>
              <input id="url" name="url" value={form.url} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="location">Location</label>
              <input id="location" name="location" value={form.location} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="audience">Target audience</label>
              <input id="audience" name="audience" value={form.audience} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="goal">Primary goal</label>
              <select id="goal" name="goal" value={form.goal} onChange={updateField}>
                <option>Generate leads</option>
                <option>Modernize design</option>
                <option>Educate clients</option>
                <option>Showcase team / services</option>
              </select>
            </div>
            <div>
              <label htmlFor="objective">Main website objective</label>
              <input id="objective" name="objective" value={form.objective} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="contentStatus">Content status</label>
              <select id="contentStatus" name="contentStatus" value={form.contentStatus} onChange={updateField}>
                <option>Keep most current content</option>
                <option>Needs selective content updates</option>
                <option>Needs major content rewrite</option>
              </select>
            </div>
            <div>
              <label htmlFor="trafficPlan">Traffic support</label>
              <select id="trafficPlan" name="trafficPlan" value={form.trafficPlan} onChange={updateField}>
                <option>Light social + occasional blog posts</option>
                <option>Minimal or no traffic support</option>
                <option>SEO + content + social in progress</option>
              </select>
            </div>
            <div>
              <label htmlFor="siteAge">Approximate site age (years)</label>
              <input id="siteAge" name="siteAge" type="number" min="0" value={form.siteAge} onChange={updateField} />
            </div>
            <div>
              <label htmlFor="scope">Requested scope</label>
              <select id="scope" name="scope" value={form.scope} onChange={updateField}>
                <option value="refresh">Refresh</option>
                <option value="redesign">Redesign</option>
                <option value="unsure">Unsure</option>
              </select>
            </div>
            <div>
              <label htmlFor="stylePreference">Style preference</label>
              <select id="stylePreference" name="stylePreference" value={form.stylePreference} onChange={updateField}>
                <option>Clean + professional</option>
                <option>Modern + minimal</option>
                <option>Traditional</option>
                <option>Bold</option>
              </select>
            </div>
          </div>

          <div className="check-section">
            <span className="field-label">Areas to review</span>
            <div className="check-grid">
              {Object.keys(RULES).map((key) => (
                <label className="check-card" key={key}>
                  <input
                    type="checkbox"
                    checked={form.checks.includes(key)}
                    onChange={() => updateChecks(key)}
                  />
                  <span>{RULES[key].title}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="notes">Review notes</label>
            <textarea id="notes" name="notes" value={form.notes} onChange={updateField} />
          </div>

          <div className="button-row">
            <button type="button" className="btn btn-primary" onClick={loadDemo}>
              Load demo scenario
            </button>
            <span className="helper-text">
              Output updates instantly as the intake changes.
            </span>
          </div>
        </section>

        <section className="panel output-panel">
          <div className="output-header">
            <div>
              <h3>Review output</h3>
              <p>{analysis.summary}</p>
            </div>
            <div className="score-card">
              <span>Review score</span>
              <strong>{analysis.score}</strong>
              <small>{analysis.summary}</small>
            </div>
          </div>

          <div className="badge-row">
            <span className="badge badge-high">{analysis.counts.high} high</span>
            <span className="badge badge-medium">{analysis.counts.medium} medium</span>
            <span className="badge badge-low">{analysis.counts.low} low</span>
          </div>

          <div className="issue-stack">
            {analysis.issues.map((issue) => (
              <article className={`issue-card ${severityClass(issue.severity)}`} key={issue.key}>
                <h4>{issue.title}</h4>
                <p>
                  <strong>Why it matters:</strong> {issue.why}
                </p>
                <p>
                  <strong>Recommendation:</strong> {issue.recommendation}
                </p>
              </article>
            ))}
          </div>

          <div className="two-col">
            <div className="sub-panel">
              <h4>Call talking points</h4>
              <ul>
                {analysis.issues.slice(0, 4).map((issue) => (
                  <li key={`${issue.key}-talking`}>{issue.talking}</li>
                ))}
              </ul>
            </div>
            <div className="sub-panel">
              <h4>{analysis.pathTitle}</h4>
              <p>{analysis.pathText}</p>
            </div>
          </div>
        </section>

        <section className="panel architecture-panel full-width">
          <div className="section-heading">
            <h3>Simple architecture</h3>
            <p>
              The first version can stay lightweight: intake plus rule engine plus output
              generator. A later version can layer in screenshot capture, page scanning,
              CRM context, transcript-assisted recaps, and pre-approved content suggestions.
            </p>
          </div>

          <div className="flow-grid">
            <div className="flow-card">
              <span>Inputs</span>
              <h4>Website + client context</h4>
              <ul>
                <li>URL, location, audience, goals, and site age</li>
                <li>Refresh vs redesign context from support or CX</li>
                <li>Examples the client likes and scope notes</li>
                <li>Optional recaps, screenshots, or transcripts</li>
              </ul>
            </div>
            <div className="flow-card">
              <span>Processing</span>
              <h4>Rules + recommendation engine</h4>
              <ul>
                <li>Homepage, CTA, lead-gen, SEO, mobile, and trust checks</li>
                <li>Refresh vs redesign decision logic</li>
                <li>Traffic support recommendations from SEO and social guidance</li>
                <li>Severity scoring and next-step generation</li>
              </ul>
            </div>
            <div className="flow-card">
              <span>Outputs</span>
              <h4>Internal + client-ready deliverables</h4>
              <ul>
                <li>Review scorecard and prioritized issues</li>
                <li>Suggested actions and example fixes</li>
                <li>Call talking points and path recommendation</li>
                <li>Recap email or one-page summary</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="panel examples-panel full-width">
          <div className="section-heading">
            <h3>Example before-and-after refreshes</h3>
            <p>
              These examples show the kind of visual guidance the tool can surface during
              review calls: better above-the-fold use, clearer hierarchy, stronger section
              packaging, and content grouped for easier scanning.
            </p>
          </div>

          <div className="example-grid">
            <ExampleCard
              title="Torimax homepage refresh"
              note="Improved hero usage, clearer content grouping, stronger card treatments, and more intentional CTA placement."
              beforeSrc="/torimax-before.png"
              afterSrc="/torimax-after.png"
            />
            <ExampleCard
              title="Mason SRI / ESG landing page"
              note="Moved from a lighter draft concept to a richer educational page with stronger visual anchors, structured sections, and clearer storytelling."
              beforeSrc="/masonlifeplanning-sri-before.png"
              afterSrc="/masonlifeplanning-sri-after.png"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
