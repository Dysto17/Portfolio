// Edit your text here. Anything left as "" stays hidden.
window.SITE = {
  name: "Raaid Azzam",
  email: "raaidazzam@gmail.com",
  linkedin: "https://linkedin.com/in/raaid-azzam-9bb64428a",   // full link, starting with https://
  phone: "",
  // Each block: a heading, then one line per paragraph.
  about: [
    ["Who I am", [
      "I'm a final-year BBA student at ICFAI Business School (IBS), Hyderabad, and I'm aiming for a career in consulting. My hands-on work so far has mostly been in two areas: go-to-market strategy, which is deciding how a product reaches its customers, and financial modelling, which is testing whether the numbers behind an idea hold up."
    ]],
    ["Education", [
      "My BBA finishes in April 2027, and my CGPA is 8.04.",
      "Before that I studied at Insight International School, completing my A Levels and IGCSEs in February 2022 with 4 A*s and 5 As. I was also Chief Editor and a House President there."
    ]],
    ["Orca: consulting", [
      "In August 2026, working as a consultant under Orca, I advised two early-stage startups on how to take their products to market. For one of them I also built a pitch deck, the presentation a startup uses to explain its business."
    ]],
    ["Greater Than Education Technologies: marketing intern", [
      "From June to July 2026 I interned at this education company, part of the Narayana Group, one of India's largest schooling groups. I wrote 30 scripts and edited podcasts."
    ]],
    ["Seahath Canning Company, Goa: intern", [
      "From June to July 2025 I worked on where a canning business could go next. I designed two diversification strategies and assessed whether they were feasible. One was ready-to-eat fish products made from existing supplies. The other was gift boxes, which would be cheap to start, and it covered suppliers, distribution channels and marketing material.",
      "I also wrote 5 financial reports using ratio analysis and DCF valuation, which estimates what something is worth from the cash it is expected to earn. Alongside that I handled daily financial operations for 7 business accounts in TallyPrime and presented research on interest-free financing models to senior management."
    ]],
    ["E-Cell: head of marketing", [
      "From June 2025 to April 2026 I led marketing for the undergraduate E-Cell, the college's entrepreneurship club. I led the work of rebranding and restructuring the club into an E-Cell, and its following grew by 33% in a year.",
      "I interviewed more than 60 applicants to build a team of 15, mentored over 40 members, and directed design and content for more than 30 promotional pieces across 8 university events."
    ]],
    ["Thrithi: finance head", [
      "For Thrithi, our annual college fest with about 5,000 participants, I managed a budget of ₹50 lakh and coordinated with competition winners."
    ]],
    ["Projects", [
      "I built a three-statement model for Dr. Reddy's, linking the income statement, balance sheet and cash flow statement so that a change in one carries through to the others.",
      "For a business planning project I put together a Business Model Canvas (a one-page map of how a business works), a website interface and financial forecasts.",
      "I also coordinated a speaker with a digital following of over 10,000 for an international history webinar."
    ]],
    ["Certifications", [
      "I completed the EY CAFTA Hybrid Program in October 2026 and have also done the McKinsey Forward Program.",
      "My other courses cover financial modelling (Finlatics), digital marketing (Udemy), HubSpot SEO, social media marketing, WordPress and Google Ads."
    ]],
    ["Skills and languages", [
      "On the finance side I work with financial modelling, DCF valuation, ratio analysis and TallyPrime. My tools include Microsoft Office, R Studio, Adobe, Affinity and video editing.",
      "I speak English, Hindi and Urdu fluently, and I'm learning Arabic and Telugu."
    ]],
    ["Awards", [
      "I won Finpoly, the TEDxIBS Competition and the IBS Mock Budget, and was a finalist at the IIT Bombay E-Summit."
    ]]
  ],
  resume: "resume.pdf",
  // Case studies. "channel" is where each one shows. Fill in "found" with your conclusion; empty parts stay hidden.
  cases: [
    { channel: "finance", title: "Dr. Reddy's: three-statement forecast",
      problem: "Build a forecast for the company in which the income statement, balance sheet and cash flow statement stay consistent with each other.",
      did: "I built an Excel model on five years of history (FY21 to FY25), with three scenarios and a sheet of checks.",
      found: "" },
    { channel: "strategy", title: "Seahath Canning: where to diversify",
      problem: "Find new lines of business for a canning company in Goa, and test whether they were feasible.",
      did: "I designed two strategies: ready-to-eat fish products made from existing supplies, and gift boxes that would be cheap to start. For the gift boxes I covered suppliers, distribution channels and marketing material.",
      found: "" },
    { channel: "strategy", title: "EY CAFTA case competition: commodity risk",
      problem: "A fictional steel manufacturer needed a plan for managing commodity, currency and interest rate risk.",
      did: "Our team worked through commodity hedging, currency cover using forwards, collars and options, interest rate exposure, treasury measures and scenarios in Excel.",
      found: "" }
  ],
  // The TV channels, and which folders in public/work each one shows.
  channels: [
    { id: "design",   title: "Graphic design",      folders: ["posters", "graphic-design"] },
    { id: "finance",  title: "Financial modelling", folders: ["excel"] },
    { id: "strategy", title: "Strategy",            folders: ["presentations"] },
    { id: "documents", title: "Other documents",    folders: ["documents"] },
    { id: "about",    title: "About me",            folders: [] }
  ],
  folders: {
    "posters": "Posters",
    "graphic-design": "Other design work",
    "excel": "Excel models",
    "presentations": "Presentations and pitch decks",
    "documents": "Other documents"
  }
};
