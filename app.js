// Keep public-facing company details in one place so shared pages stay consistent.
const company = {
  name: "KANGLEI PVT. LTD.",
  tagline: "Building Tomorrow, Today.",
  founder: "Irom Rakesh Singh",
  email: "support@kangleipvtltd.in",
  phone: "+91 9863765467",
  address: "Imphal, Manipur, India"
};

const services = [
  ["✳", "Artificial Intelligence & Machine Learning", "Exploring intelligent technologies and language-focused AI experiences."],
  ["⌘", "Software Development", "Thoughtful software shaped around real needs and responsible engineering."],
  ["▤", "Website & Application Development", "Digital experiences designed to be useful, accessible and ready to grow."],
  ["◈", "Digital Products & Services", "Ideas for digital products that can make everyday experiences better."],
  ["⌁", "Technology Consulting", "A collaborative perspective on technology choices, product direction and delivery."],
  ["⌬", "Research & Innovation", "Learning, experimentation and exploration of emerging technologies."],
  ["↗", "IT Solutions", "Practical technology approaches for modern organisations and their teams."]
];

const principles = [
  ["Innovation", "Stay curious, explore new possibilities and turn thoughtful ideas into progress."],
  ["Integrity", "Act honestly, communicate clearly and earn trust through our choices."],
  ["Excellence", "Bring care, craft and a commitment to continuous improvement to every effort."],
  ["Customer commitment", "Listen closely and work toward outcomes that create meaningful value."],
  ["Growth", "Learn from experience and build capability with a long-term perspective."],
  ["Responsibility", "Consider the wider impact of technology and act with care."]
];

const leadershipMembers = [
  ["Irom Rakesh Singh", "Founder & Chief Executive Officer (CEO)"],
  ["Oinam Sanatomba", "Chief Operating Officer (COO)"],
  ["Kangjam Nilakumar", "Chief Finance Officer (CFO)"],
  ["Thangjam Bishesh", "Chief Marketing Officer (CMO)"],
  ["Leishangthem Joychandra Meitei", "Chief Technology / Information Officer (CTO / CIO)"],
  ["Nameirakpam Robinson Meitei", "Chief Human Resources Officer (CHRO)"],
  ["Nongmeikapam Robindro Singh", "Vice President (VP) / Assistant Vice President (AVP)"],
  ["Thoudam Nisita Devi", "Manager"],
  ["Salam Premeshori Devi", "Team Lead / Supervisor"]
];

const milestones = [
  ["The beginning", "The Kanglei journey takes shape around a vision for technology and opportunity."],
  ["Learning by building", "A period of experimentation, learning and early technology development."],
  ["Kanglei AI initiative", "Exploring artificial intelligence, language accessibility and new digital experiences."],
  ["Looking forward", "Continuing the journey with an open mind and a commitment to responsible innovation."]
];

// Add only announcements that have been approved for publication.
const articles = [];

function navDropdown(label, id, items, active = false) {
  return `<div class="nav-dropdown${active ? " is-active" : ""}">
    <button class="nav-dropdown-trigger" type="button" aria-expanded="false" aria-controls="dropdown-${id}"${id === "services" ? ' data-section-target="services"' : ""}>
      ${label}<span class="dropdown-chevron" aria-hidden="true">⌄</span>
    </button>
    <div class="dropdown-menu" id="dropdown-${id}">
      ${items.map(([name, href]) => {
        const section = href.match(/^index\.html#(services|technology-ecosystem)$/)?.[1];
        return `<a href="${href}"${section ? ` data-section-link="${section}"` : ""}>${name}</a>`;
      }).join("")}
    </div>
  </div>`;
}

function renderHeader(active) {
  const aboutItems = [
    ["Company Overview", "about.html#overview"],
    ["Our Vision & Mission", "about.html#vision"],
    ["Founder & Leadership", "about.html#founder"],
    ["Meet Our Leadership", "about.html#leadership"],
    ["Our Team & Workforce", "about.html#workforce"],
    ["Company Journey", "recognition.html#journey"]
  ];
  const projectItems = [
    ["Kanglei AI", "projects.html#kai"],
    ["Kanglei AI Calling Agent", "projects.html#project-kai-calling-agent"],
    ["Puya AI", "projects.html#project-puya"],
    ["Leon AI", "projects.html#project-leon"],
    ["Bosem", "projects.html#project-bosem"],
    ["Cohsem", "projects.html#project-cohsem"],
    ["Upcoming Projects", "projects.html#upcoming-projects"]
  ];
  const serviceItems = [
    ["AI Solutions", "index.html#services"],
    ["Software Development", "index.html#services"],
    ["Digital Solutions", "index.html#services"],
    ["Technology Innovation", "index.html#services"]
  ];
  const companyItems = [
    ["Awards & Recognition", "recognition.html"],
    ["Partnerships", "index.html#technology-ecosystem"],
    ["News & Announcements", "news.html"],
    ["Careers", "careers.html"]
  ];
  const isCurrent = page => active === page;
  document.querySelector("#site-header").innerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="${company.name} home"${isCurrent("home") ? ' aria-current="page"' : ""}>
          <img class="brand-logo" src="kanglei-logo.png" alt=""><span>${company.name}</span>
        </a>
        <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
          <a class="top-link" href="index.html"${isCurrent("home") ? ' aria-current="page"' : ""}>Home</a>
          ${navDropdown("About Us", "about", aboutItems, isCurrent("about"))}
          ${navDropdown("Projects", "projects", projectItems, isCurrent("projects"))}
          ${navDropdown("Services", "services", serviceItems)}
          <a class="top-link" href="recognition.html"${isCurrent("recognition") ? ' aria-current="page"' : ""}>Awards &amp; Recognition</a>
          <a class="top-link" href="index.html#technology-ecosystem" data-section-link="technology-ecosystem">Partnerships</a>
          ${navDropdown("Company", "company", companyItems, ["recognition", "news", "article", "careers"].includes(active))}
          <a class="mobile-nav-extra" href="careers.html"${isCurrent("careers") ? ' aria-current="page"' : ""}>Careers</a>
          <a class="mobile-nav-extra" href="contact.html"${isCurrent("contact") ? ' aria-current="page"' : ""}>Contact Us</a>
          <a class="mobile-nav-cta" href="contact.html">Get in touch <span aria-hidden="true">→</span></a>
        </nav>
        <div class="nav-right">
          <div class="nav-utility-links">
            <a href="careers.html"${isCurrent("careers") ? ' aria-current="page"' : ""}>Careers</a>
            <a href="contact.html"${isCurrent("contact") ? ' aria-current="page"' : ""}>Contact Us</a>
          </div>
          <a class="button button-primary nav-contact-cta" href="contact.html">Get in touch <span class="arrow" aria-hidden="true">→</span></a>
          <div class="nav-actions">
          <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation menu" aria-controls="primary-navigation" aria-expanded="false"><span class="menu-icon" aria-hidden="true"><i></i><i></i></span></button>
          </div>
        </div>
      </div>
    </header>`;
}

function renderFooter() {
  document.querySelector("#site-footer").innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top">
          <div class="footer-brand">
            <a class="brand" href="index.html"><img class="brand-logo" src="kanglei-logo.png" alt=""><span>${company.name}</span></a>
            <p>${company.tagline}<br>Innovation Without Boundaries. Technology Without Limits.</p>
            <div class="footer-contact"><a href="mailto:${company.email}">${company.email}</a><a href="tel:+919863765467">${company.phone}</a><span>${company.address}</span></div>
          </div>
          <div class="footer-grid">
            <div class="footer-column"><h3>Discover</h3><a href="about.html">About us</a><a href="index.html#services">Our services</a><a href="index.html#technology-ecosystem">Technology ecosystem</a><a href="projects.html">Our brands &amp; projects</a><a href="recognition.html">Awards &amp; recognition</a></div>
            <div class="footer-column"><h3>Company</h3><a href="careers.html">Careers</a><a href="news.html">News &amp; updates</a><a href="contact.html">Contact us</a><a href="about.html#founder">Founder &amp; leadership</a><a href="about.html#leadership">Meet our leadership</a><a href="about.html#workforce">Our team &amp; workforce</a></div>
            <div class="footer-column"><h3>Information</h3><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms &amp; conditions</a><a href="https://kangleiai.site" target="_blank" rel="noopener noreferrer">Kanglei AI ↗</a></div>
          </div>
        </div>
        <div class="footer-bottom"><p>© 2026 ${company.name} All Rights Reserved.</p><p>${company.tagline}</p></div>
      </div>
    </footer>`;
}

function pageHero(eyebrow, title, copy) {
  return `<section class="page-hero page-enter"><div class="container"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${copy}</p></div></section>`;
}

function sectionHeading(eyebrow, title, copy = "") {
  return `<div class="section-heading"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${copy ? `<p>${copy}</p>` : ""}</div>`;
}

function cardGrid(items, className = "service-card") {
  return items.map(([icon, title, copy]) => `
    <article class="${className} reveal"><span class="card-icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${copy}</p></article>`).join("");
}

function timeline(items) {
  return `<div class="timeline">${items.map(([title, copy], index) => `
    <article class="timeline-item reveal"><span class="eyebrow">${String(index + 1).padStart(2, "0")} / JOURNEY</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div>`;
}

function homePage() {
  return `
    <section class="hero">
      <div class="container"><div class="hero-inner page-enter">
        <div class="hero-kicker"><span class="pulse" aria-hidden="true"></span>Technology · Intelligence · Possibility</div>
        <h1 class="hero-title"><span class="hero-title-word">Kanglei</span> <span class="gradient-text hero-title-word">Pvt. Ltd.</span></h1>
        <p class="hero-copy">Exploring the boundaries of intelligence, innovation and next-generation technology.</p>
        <div class="hero-buttons"><a class="button button-primary" href="about.html">Explore our company <span class="arrow" aria-hidden="true">→</span></a><a class="button button-quiet" href="projects.html">Discover our innovations <span class="arrow" aria-hidden="true">↗</span></a></div>
        <div class="hero-foot">Building tomorrow, today</div>
      </div></div>
    </section>
    <section class="section"><div class="container split">
      <div class="split-copy reveal"><span class="eyebrow">A vision in motion</span><h2>Ideas for a more connected future.</h2><p>KANGLEI PVT. LTD. is an ambitious company committed to innovation, technological development and digital solutions. We believe technology can connect people, address real-world challenges and create more meaningful experiences.</p><a class="line-link" href="about.html">Get to know us <span aria-hidden="true">→</span></a></div>
      <div class="visual-panel reveal" role="img" aria-label="Abstract blue light and orbital forms representing technology and possibility"><div class="visual-core" aria-hidden="true">K</div><span class="visual-caption">Curiosity to capability</span></div>
    </div></section>
    <section class="section section-tight" id="services"><div class="container">
      <div class="service-intro"><div><span class="eyebrow">What we explore</span><h2>Technology with purpose.</h2></div><p>Our areas of focus evolve as we learn, build and discover new opportunities.</p></div>
      <div class="service-grid">${cardGrid(services)}</div>
    </div></section>
    <section class="section" id="technology-ecosystem" aria-labelledby="ecosystem-title"><div class="container">
      <div class="section-heading reveal"><span class="eyebrow">Global partnerships &amp; technology ecosystem</span><h2 id="ecosystem-title">Connected through innovation. Empowered by technology.</h2><p>We value the global technology ecosystem and the innovations developed by leading companies around the world.</p></div>
      <h3 class="ecosystem-label reveal">Technology leaders</h3>
      <div class="partner-grid">
        <a class="partner-card reveal" href="https://about.meta.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit Meta's official website">
          <div class="partner-brand"><span class="partner-mark"><img src="meta.svg" width="48" height="48" alt=""></span><span class="partner-name">Meta</span></div>
          <p>Artificial Intelligence, Social Technology &amp; Digital Connectivity.</p><span class="partner-link">Official website <span aria-hidden="true">↗</span></span>
        </a>
        <a class="partner-card reveal" href="https://about.google/" target="_blank" rel="noopener noreferrer" aria-label="Visit Google's official website">
          <div class="partner-brand"><span class="partner-mark"><img src="google.svg" width="48" height="48" alt=""></span><img class="partner-wordmark" src="google-wordmark.png" width="136" height="46" alt=""></div>
          <p>Artificial Intelligence, Cloud Computing &amp; Digital Innovation.</p><span class="partner-link">Official website <span aria-hidden="true">↗</span></span>
        </a>
        <a class="partner-card reveal" href="https://www.samsung.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit Samsung's official website">
          <div class="partner-brand"><span class="partner-mark"><img src="samsung.svg" width="48" height="48" alt=""></span><span class="partner-name">Samsung</span></div>
          <p>Consumer Electronics, Semiconductor Technology &amp; Digital Solutions.</p><span class="partner-link">Official website <span aria-hidden="true">↗</span></span>
        </a>
      </div>
      <p class="ecosystem-disclaimer">These organizations are featured as independent examples of the global technology ecosystem. KANGLEI PVT. LTD. does not claim any partnership, sponsorship, endorsement or affiliation with them.</p>
      <div class="ecosystem-outro reveal"><div><span class="eyebrow">Our approach to collaboration</span><p>We aim to explore opportunities for technological collaboration, strategic relationships and partnerships that support innovation and sustainable growth. Our long-term ambition is to connect with global technology ecosystems and contribute to next-generation digital solutions.</p></div><div><span class="eyebrow">Building a connected future</span><p>We believe the future of technology will be shaped by innovation, collaboration and shared opportunities.</p><strong>KANGLEI PVT. LTD.</strong><span class="muted">${company.tagline}</span></div></div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-heading reveal"><span class="eyebrow">Four years of progress</span><h2>Built through curiosity, shaped by experience.</h2><p>A journey of learning, experimentation and development—led by a belief in what technology can make possible.</p></div>
      <div class="stats-row reveal"><div class="stat"><strong>04</strong><span>Years of innovation and development</span></div><div class="stat"><strong>∞</strong><span>Ideas still waiting to be explored</span></div><div class="stat"><strong>01</strong><span>Long-term vision, moving forward</span></div></div>
      <div style="margin-top:28px"><a class="line-link" href="recognition.html">Explore our journey <span aria-hidden="true">→</span></a></div>
    </div></section>
    <section class="section section-tight"><div class="container">
      <div class="founder-layout" id="founder">
        <img class="founder-portrait reveal" src="founder-irom-rakesh-singh.png" alt="Black-and-white portrait of Irom Rakesh Singh in a suit and glasses, under dramatic lighting" width="768" height="1024" loading="lazy" decoding="async">
        <div class="founder-copy reveal"><span class="eyebrow">Founder &amp; leadership</span><h2>${company.founder}</h2><p class="role">Founder &amp; Visionary Leader</p><p>The vision behind KANGLEI PVT. LTD. is driven by a passion for technology, innovation and building a digitally empowered future. Through four years of learning, experimentation and development, the journey continues to explore ambitious ideas and meaningful technological initiatives.</p><p class="philosophy">“Great innovations begin with an idea, but meaningful change happens when that idea is transformed into reality.”</p><a class="line-link" href="about.html#founder">Read the founder story <span aria-hidden="true">→</span></a></div>
      </div>
    </div></section>
    <section class="section"><div class="container"><div class="cta-band reveal"><h2>There is more to imagine. Let’s build what comes next.</h2><a class="button button-primary" href="projects.html">Explore Kanglei AI <span class="arrow" aria-hidden="true">→</span></a></div></div></section>`;
}

function aboutPage() {
  return `
    ${pageHero("About Kanglei", "A company built around possibility.", "We are exploring how innovation, technology and digital transformation can create meaningful opportunities.")}
    <section class="section"><div class="container split" id="overview">
      <div class="split-copy reveal"><span class="eyebrow">Who we are</span><h2>Ambition, with purpose.</h2><p>KANGLEI PVT. LTD. is an ambitious company established with a vision to create meaningful opportunities through innovation, technology and digital transformation.</p><p>We believe technology is a powerful tool for connecting people, solving real-world challenges and creating a better future. Our work is guided by curiosity, a willingness to learn and a long-term view of what technology can make possible.</p></div>
      <div class="visual-panel reveal" role="img" aria-label="Abstract blue light and orbital forms"><div class="visual-core" aria-hidden="true">K</div><span class="visual-caption">A future worth building</span></div>
    </div></section>
    <section class="section section-tight" id="vision"><div class="container"><div class="info-grid">
      <article class="info-card reveal"><span class="eyebrow">Our vision</span><h3 style="margin-top:20px">A smarter, more connected future.</h3><p>To become a trusted and forward-thinking company contributing to a smarter, more connected and technologically empowered future.</p></article>
      <article class="info-card reveal"><span class="eyebrow">Our mission</span><h3 style="margin-top:20px">Meaningful value through innovation.</h3><p>To create meaningful value through innovation, creativity, technology and responsible business practices.</p></article>
      <article class="info-card reveal"><span class="eyebrow">Our commitment</span><h3 style="margin-top:20px">Move forward with purpose.</h3><p>We are committed to moving forward with purpose, building with responsibility and innovating with confidence.</p></article>
    </div></div></section>
    <section class="section"><div class="container">${sectionHeading("What guides us", "Our values in practice.")}<div class="value-grid">${principles.map(([title, copy]) => `<article class="info-card reveal"><span class="card-icon" aria-hidden="true">✦</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div></div></section>
    <section class="section section-tight" id="founder"><div class="container">
      <div class="founder-layout">
        <img class="founder-portrait reveal" src="founder-irom-rakesh-singh.png" alt="Black-and-white portrait of Irom Rakesh Singh in a suit and glasses, under dramatic lighting" width="768" height="1024" loading="lazy" decoding="async">
        <div class="founder-copy reveal"><span class="eyebrow">Founder &amp; leadership</span><h2>${company.founder}</h2><p class="role">Founder &amp; Visionary Leader — KANGLEI PVT. LTD.</p>
          <h3>The vision behind Kanglei</h3><p>Irom Rakesh Singh is the founder and visionary leader behind KANGLEI PVT. LTD., driven by a passion for technology, innovation and building a digitally empowered future. With a forward-thinking mindset and a strong interest in artificial intelligence and digital development, he has pursued the vision of transforming ambitious ideas into meaningful technological initiatives.</p>
          <h3>Leadership &amp; innovation</h3><p>His ambitions include advancing artificial intelligence and language technologies, developing innovative digital platforms, creating meaningful opportunities, promoting inclusive digital experiences and building with a long-term vision.</p>
          <p class="philosophy">“Great innovations begin with an idea, but meaningful change happens when that idea is transformed into reality.”</p>
          <p>KANGLEI PVT. LTD. represents a long-term vision of innovation, determination and technological possibilities. The journey continues—building, exploring and creating for a more intelligent and connected future.</p>
          <a class="line-link" href="projects.html">Discover the Kanglei AI initiative <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div></section>
    <section class="section" id="leadership"><div class="container">
      ${sectionHeading("Leadership &amp; management team", "Meet Our Leadership", "The visionaries, innovators and leaders driving Kanglei Artificial Intelligence forward.")}
      <div class="leadership-grid">${leadershipMembers.map(([name, role], index) => `
        <article class="leadership-card reveal">
          <span class="leadership-index">${String(index + 1).padStart(2, "0")} / LEADERSHIP</span>
          <h3>${name}</h3>
          <p>${role}</p>
        </article>`).join("")}
      </div>
    </div></section>
    <section class="section section-tight" id="workforce"><div class="container">
      ${sectionHeading("Our team &amp; workforce", "40 People. One Vision. A Stronger Future.", "At KANGLEI PVT. LTD., our people are the foundation of our progress. Our workforce brings together dedicated staff members and non-staff contributors who support our operations, projects, and innovation.")}
      <div class="workforce-grid">
        <article class="workforce-card reveal">
          <span class="eyebrow">Total team members</span><strong class="workforce-value">40</strong>
          <h3>One team, one vision.</h3><p>Our people contribute across the company and help move our work forward.</p>
        </article>
        <article class="workforce-card reveal">
          <span class="eyebrow">Core workforce</span><strong class="workforce-value">25</strong>
          <h3>Staff members</h3><p>Core team members responsible for management, operations, technology, administration, and project development.</p>
        </article>
        <article class="workforce-card reveal">
          <span class="eyebrow">Supporting workforce</span><strong class="workforce-value">15</strong>
          <h3>Non-staff members</h3><p>Supporting contributors who assist with various activities, projects, and operational requirements.</p>
        </article>
      </div>
      <p class="workforce-closing">Together, we move forward with one vision: <strong>Building Tomorrow, Today.</strong></p>
    </div></section>
    <section class="section"><div class="container"><div class="cta-band reveal"><h2>Innovation is a journey. We’re here for what’s next.</h2><a class="button button-primary" href="contact.html">Start a conversation <span class="arrow" aria-hidden="true">→</span></a></div></div></section>`;
}

function recognitionPage() {
  return `
    ${pageHero("Recognition & progress", "Four years of moving forward.", "A journey of development, experimentation and technological progress—still unfolding.")}
    <section class="section"><div class="container split">
      <div class="split-copy reveal"><span class="eyebrow">Four years of innovation</span><h2>Every step begins with learning.</h2><p>Under the leadership of ${company.founder}, the Kanglei journey has grown through four years of learning, experimentation, development and innovation. Each stage has helped shape a broader ambition: to create meaningful opportunities through technology.</p><p>We share milestones as they are ready to be documented. This page is designed to grow with verified achievements, certificates and media coverage.</p></div>
      <div class="visual-panel reveal" role="img" aria-label="Abstract light rings representing an unfolding journey"><div class="visual-core" aria-hidden="true">04</div><span class="visual-caption">A journey in progress</span></div>
    </div></section>
    <section class="section section-tight" id="journey"><div class="container">${sectionHeading("Our journey", "Milestones, with room to grow.", "The timeline is intentionally undated until specific milestone dates and supporting records are confirmed.")}${timeline(milestones)}</div></section>
    <section class="section"><div class="container">
      <div class="split">
        <div class="split-copy reveal"><span class="eyebrow">Language AI innovation</span><h2>Kanglei AI: an ambition in language technology.</h2><p>Kanglei AI is an important technology initiative associated with the company. Its ambition is to explore language-focused artificial intelligence and an AI-powered language operating system.</p><p>Product capabilities and development milestones will be published when they are ready to share and can be substantiated.</p><a class="line-link" href="projects.html">Explore the Kanglei AI initiative <span aria-hidden="true">→</span></a></div>
        <div class="notice reveal"><strong>Recognition, clearly represented.</strong><br><br>No authentic official Meta announcement or press release was provided for this website. We therefore cannot confirm a Meta announcement or recognition and do not imply endorsement, partnership or verification. This section can be updated with an original publication link, date and supporting documentation once independently confirmed.<div class="badge-placeholder"><span aria-hidden="true">◇</span> Verification status: not claimed</div></div>
      </div>
    </div></section>
    <section class="section section-tight"><div class="container"><div class="cta-band reveal"><h2>Progress worth sharing should be easy to verify.</h2><a class="button button-quiet" href="news.html">Company updates <span class="arrow" aria-hidden="true">→</span></a></div></div></section>`;
}

function projectsPage() {
  const portfolioProjects = [
    ["02", "project-puya", "PUYA AI", "Artificial Intelligence", "An AI initiative focused on intelligent conversations, digital assistance and modern AI experiences."],
    ["03", "project-leon", "LEON AI", "Generative Artificial Intelligence", "A generative AI initiative exploring AI-powered assistance, content creation and intelligent interactions."],
    ["04", "project-bosem", "BOSEM", "Technology & Digital Innovation", "A Kanglei project focused on expanding the company's technology portfolio through innovative digital solutions and future-oriented development."],
    ["05", "project-cohsem", "COHSEM", "Technology & Digital Innovation", "An initiative within the Kanglei project ecosystem, representing the company's commitment to developing new ideas, technologies and digital experiences."]
  ];
  const kaiFeatures = [
    "AI Chat Assistant", "Content Generation", "Image Understanding", "Coding Assistance",
    "AI Research", "Voice AI", "Language & Translation", "AI Productivity Tools"
  ];
  const callingAgentFeatures = [
    "AI-powered automated incoming and outgoing calls",
    "Natural, human-like voice conversations",
    "Intelligent speech recognition and voice responses",
    "Real-time conversational processing",
    "Automated customer support and assistance",
    "Appointment scheduling and reminders",
    "Multilingual communication capabilities",
    "Smart call handling and conversation management",
    "Business communication automation",
    "Integration with AI models and calling services"
  ];
  const upcomingAreas = [
    "Artificial Intelligence", "Language AI", "Intelligent Operating Systems", "Generative AI",
    "Automation", "Digital Assistants", "Emerging Technologies"
  ];

  return `
    <section class="kai-hero-section" aria-label="Featured project: Kanglei Artificial Intelligence">
      <article class="project-spotlight kai-particle-hero reveal" id="kai">
        <div class="project-visual kai-project-logo" role="img" aria-label="Kanglei Artificial Intelligence, KAI"><span class="kai-mark" aria-hidden="true">KAI</span><span class="kai-wordmark">Kanglei Artificial Intelligence</span></div>
        <div class="project-card-copy">
          <div class="portfolio-meta"><span class="portfolio-number">01</span><span class="eyebrow">Artificial Intelligence &amp; Language Technology</span></div>
          <h1>Kanglei Artificial Intelligence <span class="muted">(KAI)</span></h1>
          <p class="muted">An AI-powered digital platform focused on intelligent assistance, language technology and modern digital experiences.</p>
          <h3 class="feature-heading">Platform features</h3>
          <ul class="feature-list">${kaiFeatures.map(feature => `<li>${feature}</li>`).join("")}</ul>
          <a class="button button-primary" href="https://kangleiai.site" target="_blank" rel="noopener noreferrer">Visit kangleiai.site <span class="arrow" aria-hidden="true">↗</span></a>
        </div>
      </article>
    </section>
    <section class="section"><div class="container">
      <div class="section-heading reveal"><span class="eyebrow">Our projects</span><h2>Innovation. Ideas. Impact.</h2><p>At KANGLEI PVT. LTD., we transform ambitious ideas into meaningful technological initiatives. Our portfolio reflects our commitment to artificial intelligence, digital innovation and future technologies.</p></div>
      <div class="portfolio-grid">${portfolioProjects.map(([number, id, name, category, description]) => `
        <article class="info-card portfolio-card reveal" id="${id}">
          <div class="portfolio-meta"><span class="portfolio-number">${number}</span><span class="eyebrow">${category}</span></div>
          <h3>${name}</h3><p>${description}</p>
        </article>`).join("")}
        <article class="info-card portfolio-card calling-agent-card reveal" id="project-kai-calling-agent">
          <div class="calling-agent-overview">
            <div class="portfolio-meta"><span class="portfolio-number">06</span><span class="eyebrow">Artificial Intelligence | Voice AI | Conversational Automation</span></div>
            <h3>Kanglei AI Calling Agent</h3>
            <p>An intelligent AI-powered voice communication system developed under Kanglei Artificial Intelligence. It is designed to automate telephone conversations through natural, human-like AI voice interactions.</p>
            <p class="calling-agent-tagline">“Every Call. Powered by Intelligence.”</p>
          </div>
          <div class="calling-agent-details">
            <div><h4>Key features</h4><ul class="feature-list calling-agent-features">${callingAgentFeatures.map(feature => `<li>${feature}</li>`).join("")}</ul></div>
            <div class="calling-agent-vision"><h4>Project vision</h4><p>To transform traditional telephone communication into intelligent, automated and natural conversations powered by artificial intelligence.</p></div>
          </div>
        </article>
      </div>
    </div></section>
    <section class="section section-tight" id="upcoming-projects"><div class="container">
      ${sectionHeading("Upcoming intelligence", "More possibilities on the horizon.", "Projects in this section are upcoming initiatives, not announcements of currently available products.")}
      <div class="portfolio-grid">
        <article class="info-card portfolio-card upcoming-card reveal">
          <div class="portfolio-meta"><span class="portfolio-number">07</span><span class="status-pill">Upcoming</span></div>
          <span class="eyebrow">Upcoming Artificial Intelligence Initiative</span><h3>BOBA</h3>
          <p>An upcoming intelligence project exploring innovative AI-powered experiences and next-generation digital interactions.</p>
        </article>
        <article class="info-card portfolio-card future-card reveal">
          <div class="portfolio-meta"><span class="portfolio-number">08</span><span class="status-pill">In exploration</span></div>
          <span class="eyebrow">Other upcoming innovations</span><h3>New frontiers in technology.</h3>
          <p>Future initiatives may explore:</p>
          <ul class="future-list">${upcomingAreas.map(area => `<li>${area}</li>`).join("")}</ul>
        </article>
      </div>
    </div></section>
    <section class="section"><div class="container">
      ${sectionHeading("Our vision", "Create technology that creates lasting value.", "To transform ambitious ideas into meaningful technological experiences and build products that create lasting value.")}
      <div class="cta-band reveal"><h2>KANGLEI PVT. LTD.</h2><div><p class="muted">Building Tomorrow, Today.</p><span class="muted">Innovation Without Boundaries. Technology Without Limits.</span></div></div>
    </div></section>
    <section class="section"><div class="container"><div class="cta-band reveal"><h2>Have an idea or a collaboration in mind?</h2><a class="button button-primary" href="contact.html">Talk with us <span class="arrow" aria-hidden="true">→</span></a></div></div></section>`;
}

function careersPage() {
  return `
    ${pageHero("Careers at Kanglei", "Help shape what comes next.", "We believe good work starts with curiosity, commitment and the willingness to keep learning.")}
    <section class="section"><div class="container split">
      <div class="split-copy reveal"><span class="eyebrow">Opportunities</span><h2>Build your path with purpose.</h2><p>We are preparing this space for job opportunities, internships and recruitment announcements. There are no verified openings published here at this time.</p><p>Career development at Kanglei is grounded in continuous learning, creativity, collaboration and responsible innovation. Check back for future opportunities.</p></div>
      <div class="notice reveal"><strong>Open positions</strong><br><br>No current vacancies or internship programmes have been announced. We will publish role details here when applications are open.</div>
    </div></section>
    <section class="section section-tight"><div class="container">
      ${sectionHeading("Stay in touch", "Interested in future opportunities?", "You can prepare a message and attach a resume below. This static site has no application backend configured, so submissions are not uploaded or sent.")}
      <form class="form-panel local-only-form" data-form-kind="career">
        <div class="form-grid">
          <div class="field"><label for="career-name">Full name</label><input id="career-name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="career-email">Email address</label><input id="career-email" name="email" type="email" autocomplete="email" required></div>
          <div class="field full"><label for="career-interest">Area of interest</label><input id="career-interest" name="interest" placeholder="For example, AI research or software development" required></div>
          <div class="field full"><label for="career-resume">Resume (optional)</label><input id="career-resume" name="resume" type="file" accept=".pdf,.doc,.docx"><small>Files remain in your browser and are not uploaded by this website.</small></div>
          <div class="field full"><label for="career-message">A short introduction</label><textarea id="career-message" name="message" required></textarea></div>
        </div>
        <button class="button button-primary" style="margin-top:22px" type="submit">Preview application <span class="arrow" aria-hidden="true">→</span></button><p class="form-note" aria-live="polite"></p>
      </form>
    </div></section>`;
}

function newsPage() {
  const cards = articles.length
    ? `<div class="project-grid">${articles.map(item => `<article class="project-card"><div class="project-visual" aria-hidden="true"><span class="kai-mark">K</span></div><div class="project-card-copy"><span class="eyebrow">${item.date} · ${item.category}</span><h3 style="margin-top:12px">${item.title}</h3><p>${item.summary}</p><a class="line-link" href="article.html?id=${encodeURIComponent(item.id)}">Read update <span aria-hidden="true">→</span></a></div></article>`).join("")}</div>`
    : `<div class="empty-state">There are no official announcements published yet. Company updates, product launches, press releases and recognition news will appear here when approved for publication.</div>`;
  return `${pageHero("News & announcements", "A clear record of what’s new.", "Official company updates, product developments and announcements—shared with care and context.")}
    <section class="section"><div class="container">${sectionHeading("The latest", "Updates from Kanglei.", "Only confirmed and approved announcements are published here.")}${cards}</div></section>`;
}

function articlePage() {
  const id = new URLSearchParams(location.search).get("id");
  const article = articles.find(item => item.id === id);
  if (!article) return `${pageHero("Company updates", "No article to display.", "This update is not available or has not been published.")}<section class="section-tight"><div class="container"><a class="line-link" href="news.html">Back to news <span aria-hidden="true">→</span></a></div></section>`;
  document.title = `${article.title} — KANGLEI PVT. LTD.`;
  return `${pageHero(`${article.date} · ${article.category}`, article.title, article.summary)}<section class="section"><div class="container legal-copy">${article.body}<a class="line-link" href="news.html">Back to all updates <span aria-hidden="true">→</span></a></div></section>`;
}

const privacySections = [
  ["1. Introduction", `<p>This notice describes how this website is intended to handle personal information. It is a static informational website; at present, its contact and careers forms are demonstrations only and do not transmit or store submissions. This policy should be reviewed and completed before any live data collection begins.</p>`],
  ["2. Information We Collect", `<p>The website does not currently have a configured form-processing service, user account, or analytics integration. Do not enter sensitive personal information into the demonstration forms. Basic technical information may be processed by the hosting provider when you request a page. Google Fonts is loaded from Google Fonts; your browser may connect to Google's servers to retrieve font files, subject to Google's applicable terms and privacy disclosures.</p>`],
  ["3. How We Use Information", `<p>No form information is collected by KANGLEI PVT. LTD. through the current front-end demonstration. Hosting logs and third-party font requests may be used by the relevant providers to deliver, secure or troubleshoot their services.</p>`],
  ["4. Cookies and Tracking Technologies", `<p>This website does not intentionally set analytics or advertising cookies. Browser storage is not used to store form submissions. Hosting infrastructure or third-party services may use technologies necessary to provide their services; their own notices apply.</p>`],
  ["5. Information Sharing", `<p>We do not sell personal information. Because no form endpoint is connected, form entries are not sent to us. Service providers that deliver hosting or fonts may process technical request data under their own terms.</p>`],
  ["6. Data Security", `<p>Security depends in part on the hosting provider and deployment configuration. Before enabling forms or other collection, the company should document access controls, encryption, incident response and appropriate safeguards. No internet transmission or storage method can be guaranteed completely secure.</p>`],
  ["7. Data Retention", `<p>This site does not retain form submissions. Hosting providers may retain logs according to their configured retention schedules. Retention periods should be confirmed with the selected provider before launch.</p>`],
  ["8. User Privacy Rights", `<p>Depending on applicable law and the circumstances, individuals may have rights concerning access to, correction or deletion of personal data, grievance redressal and consent. The Digital Personal Data Protection Act, 2023 and rules in force may apply to relevant processing in India. For privacy questions or requests, contact us at <a href="mailto:${company.email}">${company.email}</a>. A response process should be in place before personal data is collected.</p>`],
  ["9. Third-Party Websites", `<p>Links to external websites, including Kanglei AI and Google Fonts, are provided for convenience. Those websites operate independently and have their own privacy practices. Review their notices before using them.</p>`],
  ["10. Children’s Privacy", `<p>This website is not designed to knowingly collect personal information from children. Since no data submission service is active, no child-directed collection is intended. If that changes, appropriate safeguards and notices must be implemented.</p>`],
  ["11. Changes to the Privacy Policy", `<p>This notice may be updated as the website or applicable requirements change. The latest version will be posted on this page with an updated effective date. It should be reviewed by an Indian privacy professional before launch and whenever processing changes.</p>`],
  ["12. Contact Information", `<p>For privacy questions, contact KANGLEI PVT. LTD. at <a href="mailto:${company.email}">${company.email}</a>. The company location provided for this website is ${company.address}. This page is an informational draft and should be reviewed before launch.</p>`]
];

function legalPage(kind) {
  if (kind === "privacy") {
    return `${pageHero("Your information", "Privacy, with transparency.", "A plain-language overview of this site’s current data practices. Please note the important launch limitations below.")}
      <section class="section"><div class="container legal-copy"><div class="notice"><strong>Draft for review.</strong><br><br>This static website does not currently transmit form submissions. Hosting retention settings must be confirmed before launch. This policy should be reviewed by an Indian privacy professional and updated to match the final deployment.</div>${privacySections.map(([title, copy]) => `<section><h2>${title}</h2>${copy}</section>`).join("")}<p><strong>Last reviewed: 11 December 2026</strong></p></div></section>`;
  }
  const sections = [
    ["1. Introduction", "These terms govern access to and use of the KANGLEI PVT. LTD. website. By using the website, you agree to comply with these terms and applicable law. If you do not agree, please discontinue use."],
    ["2. About Our Company", `This website presents information about KANGLEI PVT. LTD., its areas of interest and initiatives. The company contact email is ${company.email} and its stated location is ${company.address}. No company registration details are claimed here.`],
    ["3. Website Usage", "You may use this website for lawful, personal and informational purposes. You must not misuse the website, interfere with its operation, attempt unauthorised access, or use it in a way that violates applicable law or another person's rights."],
    ["4. Intellectual Property Rights", "Unless otherwise indicated, website text, design and original materials are owned by or used with permission by KANGLEI PVT. LTD. You may not reproduce, distribute, modify or commercially exploit protected materials without prior permission, except as permitted by law."],
    ["5. Products and Services", "Website descriptions of projects and areas of interest are general information, not an offer, guarantee of availability or commitment to deliver a particular product or service. Product status and capabilities may change."],
    ["6. Third-Party Services and Links", "External websites and services are controlled by their respective providers. Links are provided for convenience and do not imply endorsement, partnership or responsibility for third-party content or practices."],
    ["7. User Submissions", "The contact and careers forms on this static site are demonstrations only. They do not transmit submissions or uploaded files. Do not submit confidential or sensitive information. If functional submission features are added, separate instructions and applicable privacy terms will be provided."],
    ["8. Limitation of Liability", "To the extent permitted by applicable law, the website is provided on an \"as available\" basis. KANGLEI PVT. LTD. does not guarantee uninterrupted access, error-free content or suitability for a particular purpose. Nothing in these terms excludes liability that cannot lawfully be excluded."],
    ["9. Disclaimer", "Website information is provided for general informational purposes and is not professional, legal, financial or technical advice. Reasonable care is taken with published information, but it may be incomplete or change without notice."],
    ["10. Suspension and Termination", "We may modify, suspend or discontinue any part of the website where reasonably necessary, including for maintenance, security, legal compliance or operational reasons."],
    ["11. Privacy", "Use of personal information is described in the Privacy Policy. The current forms are not connected to a submission service. Please read the Privacy Policy before using the website."],
    ["12. Changes to Terms", "These terms may be revised from time to time. The updated version will be published on this page and take effect when posted, unless stated otherwise. Continued use after an update constitutes acceptance to the extent allowed by law."],
    ["13. Governing Law and Jurisdiction", "These terms are governed by the laws of India. Subject to applicable law, courts in India having competent jurisdiction will have jurisdiction over disputes relating to these terms or the website."],
    ["14. Contact Information", `Contact KANGLEI PVT. LTD. at ${company.email} or ${company.phone}. The company location provided for this website is ${company.address}.`]
  ];
  return `${pageHero("Website terms", "Clear expectations. Built on trust.", "Terms for using this website. These draft terms should be reviewed by an Indian legal professional before publication.")}
    <section class="section"><div class="container legal-copy"><div class="notice"><strong>Legal review required.</strong><br><br>This is general website copy, not legal advice. Have an Indian legal professional review it for the final company details, services, deployment and applicable law.</div>${sections.map(([title, copy]) => `<section><h2>${title}</h2><p>${copy}</p></section>`).join("")}<p><strong>Last reviewed: 11 December 2026</strong></p></div></section>`;
}

function contactPage() {
  return `${pageHero("Contact Kanglei", "Good things begin with a conversation.", "For business, partnership and customer support enquiries, contact the Kanglei team directly.")}
    <section class="section"><div class="container split">
      <div class="split-copy reveal"><span class="eyebrow">Reach the right team</span><h2>Let’s talk about what’s possible.</h2><p>We welcome thoughtful business and partnership conversations. Contact us by email or phone.</p>
        <div class="info-card" style="margin-top:28px"><span class="eyebrow">Company email</span><a class="line-link" href="mailto:${company.email}">${company.email} <span aria-hidden="true">↗</span></a><span class="eyebrow" style="display:block;margin-top:24px">Telephone</span><a class="line-link" href="tel:+919863765467">${company.phone} <span aria-hidden="true">↗</span></a><span class="eyebrow" style="display:block;margin-top:24px">Location</span><p>${company.address}</p></div>
      </div>
      <div class="form-panel reveal">
        <h3>Send an enquiry</h3><p class="muted">This demonstration form is not connected to an email or submission service.</p>
        <form class="local-only-form" data-form-kind="contact">
          <div class="form-grid">
            <div class="field"><label for="contact-name">Your name</label><input id="contact-name" name="name" autocomplete="name" required></div>
            <div class="field"><label for="contact-email">Email address</label><input id="contact-email" name="email" type="email" autocomplete="email" required></div>
            <div class="field full"><label for="contact-topic">Enquiry type</label><select id="contact-topic" name="topic" required><option value="">Choose a topic</option><option>Business enquiry</option><option>Partnership enquiry</option><option>Customer support</option><option>Other</option></select></div>
            <div class="field full"><label for="contact-message">How can we help?</label><textarea id="contact-message" name="message" required></textarea></div>
          </div>
          <button class="button button-primary" style="margin-top:22px" type="submit">Preview enquiry <span class="arrow" aria-hidden="true">→</span></button><p class="form-note" aria-live="polite"></p>
        </form>
      </div>
    </div></section>
    <section class="section section-tight"><div class="container"><div class="notice"><strong>Location &amp; social links</strong><br><br>KANGLEI PVT. LTD. is based in ${company.address}. A map can be added when a precise location is available. Official social links can be added when confirmed.</div></div></section>`;
}

const pageRenderers = {
  home: homePage,
  about: aboutPage,
  recognition: recognitionPage,
  projects: projectsPage,
  careers: careersPage,
  news: newsPage,
  article: articlePage,
  privacy: () => legalPage("privacy"),
  terms: () => legalPage("terms"),
  contact: contactPage
};

const titles = {
  home: "Home", about: "About", recognition: "Recognition", projects: "Projects",
  careers: "Careers", news: "News", article: "News", privacy: "Privacy policy",
  terms: "Terms & conditions", contact: "Contact"
};

function initializeUniverse(page) {
  const host = document.createElement("div");
  host.className = "universe-backdrop";
  host.dataset.page = page;
  host.setAttribute("aria-hidden", "true");
  document.body.prepend(host);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    host.classList.add("is-static");
    return;
  }
  if (!window.WebGL2RenderingContext) {
    host.classList.add("is-fallback");
    console.warn("WebGL2 is unavailable; using the static universe background.");
    return;
  }

  const loadScene = () => import("./three.module.js").then(THREE => {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.devicePixelRatio < 1.6,
        powerPreference: "low-power"
      });
    } catch (error) {
      host.classList.add("is-fallback");
      console.warn("The 3D background could not initialize; using the static background.", error);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.z = 9;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.className = "universe-canvas";
    host.append(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x829bcb, 1.25));
    const keyLight = new THREE.DirectionalLight(0xe4eeff, 2.4);
    keyLight.position.set(3.5, 5, 6);
    scene.add(keyLight);
    const blueLight = new THREE.PointLight(0x397dff, 24, 15);
    blueLight.position.set(3, 0.8, 2);
    scene.add(blueLight);
    const violetLight = new THREE.PointLight(0x8357ff, 18, 13);
    violetLight.position.set(-3.5, -1.5, -1);
    scene.add(violetLight);

    const universe = new THREE.Group();
    scene.add(universe);
    const heroCluster = new THREE.Group();
    universe.add(heroCluster);

    const chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9dbbff,
      metalness: 0.72,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0x10285f,
      emissiveIntensity: 0.42
    });
    const violetMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x926bff,
      metalness: 0.62,
      roughness: 0.24,
      clearcoat: 1,
      emissive: 0x241044,
      emissiveIntensity: 0.3
    });
    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.78, 0.2, 144, 18, 2, 3),
      chromeMaterial
    );
    heroCluster.add(core);

    const rings = [];
    for (let index = 0; index < 3; index += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.42 + index * 0.13, index === 0 ? 0.018 : 0.009, 8, 128),
        new THREE.MeshBasicMaterial({
          color: index === 1 ? 0x9b78ff : 0x6daaff,
          transparent: true,
          opacity: index === 0 ? 0.42 : 0.24
        })
      );
      ring.rotation.set(0.72 + index * 0.5, 0.15 + index * 0.4, index * 0.55);
      heroCluster.add(ring);
      rings.push(ring);
    }

    const wireframe = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.72, 1),
      new THREE.MeshBasicMaterial({ color: 0x5278c9, wireframe: true, transparent: true, opacity: 0.14 })
    );
    heroCluster.add(wireframe);

    const satellites = [];
    for (let index = 0; index < 7; index += 1) {
      const material = index % 3 === 0 ? violetMaterial : chromeMaterial;
      const geometry = index % 2 === 0
        ? new THREE.IcosahedronGeometry(0.12 + (index % 3) * 0.035, 1)
        : new THREE.SphereGeometry(0.09 + (index % 3) * 0.025, 20, 16);
      const satellite = new THREE.Mesh(geometry, material);
      const angle = (index / 7) * Math.PI * 2;
      satellite.userData = { angle, radius: 1.85 + (index % 2) * 0.35, speed: 0.12 + (index % 3) * 0.035 };
      heroCluster.add(satellite);
      satellites.push(satellite);
    }

    const particleCount = window.innerWidth < 700 ? 120 : 260;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      particlePositions[index * 3] = (Math.random() - 0.5) * 14;
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 9;
      particlePositions[index * 3 + 2] = -3 - Math.random() * 9;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        color: 0x9dbfff,
        size: 0.027,
        transparent: true,
        opacity: 0.62,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    scene.add(particles);

    const floaters = [];
    for (let index = 0; index < 11; index += 1) {
      const floater = new THREE.Mesh(
        index % 2 ? new THREE.OctahedronGeometry(0.12, 0) : new THREE.SphereGeometry(0.075, 16, 12),
        index % 3 ? chromeMaterial : violetMaterial
      );
      floater.userData = {
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 6,
        z: -1 - Math.random() * 6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.18 + Math.random() * 0.24
      };
      floater.position.set(floater.userData.x, floater.userData.y, floater.userData.z);
      universe.add(floater);
      floaters.push(floater);
    }

    const pointerTarget = new THREE.Vector2();
    const pointer = new THREE.Vector2();
    const compactLayout = () => window.innerWidth < 760;
    const updateLayout = () => {
      const compact = compactLayout();
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1.2 : 1.6));
      heroCluster.position.x = compact ? 1.4 : 3.05;
      heroCluster.position.y = compact ? -1.35 : 0;
      heroCluster.scale.setScalar(compact ? 0.58 : 1.08);
    };
    const updatePointer = event => {
      pointerTarget.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2
      );
    };
    let scrollTarget = 0;
    let scrollPosition = 0;
    const updateScrollTarget = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = scrollable > 0 ? window.scrollY / scrollable : 0;
    };
    updateLayout();
    updateScrollTarget();
    window.addEventListener("resize", updateLayout, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("scroll", updateScrollTarget, { passive: true });

    const clock = new THREE.Clock();
    let frameId = 0;
    let hasRendered = false;
    let active = true;
    const animate = () => {
      if (!active || document.hidden) {
        frameId = 0;
        return;
      }
      frameId = window.requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      pointer.lerp(pointerTarget, 0.035);
      scrollPosition += (scrollTarget - scrollPosition) * 0.025;

      heroCluster.position.x += ((compactLayout() ? 1.4 : 3.05) - pointer.x * 0.28 - scrollPosition * 0.45 - heroCluster.position.x) * 0.035;
      heroCluster.position.y = (compactLayout() ? -1.35 : 0) + Math.sin(time * 0.36) * 0.18 + Math.sin(scrollPosition * Math.PI * 2) * 0.3;
      heroCluster.rotation.set(time * 0.08 + pointer.y * 0.1, time * 0.16 + pointer.x * 0.14 + scrollPosition * 0.65, time * 0.06);
      rings.forEach((ring, index) => {
        ring.rotation.z += (index % 2 ? -1 : 1) * 0.0015;
      });
      satellites.forEach(satellite => {
        const { angle, radius, speed } = satellite.userData;
        const orbit = angle + time * speed + scrollPosition * 1.6;
        satellite.position.set(Math.cos(orbit) * radius, Math.sin(orbit * 1.2) * radius * 0.6, Math.sin(orbit) * 0.7);
        satellite.rotation.x += 0.007;
        satellite.rotation.y += 0.009;
      });
      floaters.forEach(floater => {
        const { x, y, z, phase, speed } = floater.userData;
        floater.position.x = x + Math.sin(time * speed + phase) * 0.28 + pointer.x * 0.12;
        floater.position.y = y + Math.cos(time * speed + phase) * 0.24 + scrollPosition * 0.3;
        floater.rotation.x = time * speed;
        floater.rotation.y = time * speed * 1.3;
      });
      universe.rotation.y = Math.sin(time * 0.08) * 0.08 + pointer.x * 0.035 + scrollPosition * 0.12;
      particles.rotation.y = time * 0.008 + pointer.x * 0.015;
      camera.position.x += (pointer.x * 0.16 - camera.position.x) * 0.025;
      camera.position.y += (pointer.y * 0.12 - scrollPosition * 0.18 - camera.position.y) * 0.025;
      camera.lookAt(pointer.x * 0.12, pointer.y * 0.08, 0);
      renderer.render(scene, camera);
      if (!hasRendered) {
        host.classList.add("is-ready");
        hasRendered = true;
      }
    };
    const handleVisibility = () => {
      if (!document.hidden && active && !frameId) animate();
    };
    const cleanup = () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("scroll", updateScrollTarget);
      document.removeEventListener("visibilitychange", handleVisibility);
      renderer.dispose();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("pagehide", cleanup, { once: true });
    animate();
  }).catch(error => {
    host.classList.add("is-fallback");
    console.error("Could not load the Three.js background; using the static background.", error);
  });
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(loadScene, { timeout: 1600 });
  } else {
    window.setTimeout(loadScene, 180);
  }
}

function initializeParticleField() {
  const host = document.createElement("div");
  host.className = "site-particle-field";
  host.setAttribute("aria-hidden", "true");
  document.body.prepend(host);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    host.classList.add("is-static");
    return;
  }
  if (!window.WebGL2RenderingContext) {
    host.classList.add("is-fallback");
    console.warn("WebGL2 is unavailable; showing the site without animated particles.");
    return;
  }

  let disposed = false;
  let loading = false;
  let inView = true;
  let frameId = 0;
  let renderer;
  let scene;
  let camera;
  let points;
  let geometry;
  let material;
  let resizeHandler;
  let resizeObserver;
  let elapsed = 0;
  let lastFrameTime = 0;
  const pointer = { x: 0, y: 0, strength: 0 };
  const pointerTarget = { x: 0, y: 0, strength: 0 };

  const updatePointer = (clientX, clientY) => {
    const bounds = host.getBoundingClientRect();
    pointerTarget.x = ((clientX - bounds.left) / Math.max(1, bounds.width)) * 2 - 1;
    pointerTarget.y = 1 - ((clientY - bounds.top) / Math.max(1, bounds.height)) * 2;
    pointerTarget.strength = 1;
  };
  const handlePointerMove = event => updatePointer(event.clientX, event.clientY);
  const handlePointerLeave = () => { pointerTarget.strength = 0; };
  const handlePointerOut = event => {
    if (!event.relatedTarget) handlePointerLeave();
  };
  const handleTouchMove = event => {
    const touch = event.touches[0];
    if (touch) updatePointer(touch.clientX, touch.clientY);
  };

  const createGeometry = (THREE, width, height, cameraZ, fov) => {
    const columns = width < 640 ? 84 : width < 1100 ? 160 : 210;
    const rows = Math.max(50, Math.min(220, Math.round(columns * height / Math.max(1, width))));
    const count = Math.min(width < 640 ? 15000 : 26000, columns * rows);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const opacities = new Float32Array(count);
    const seeds = new Float32Array(count);
    const viewHeight = 2 * cameraZ * Math.tan(THREE.MathUtils.degToRad(fov / 2));
    const viewWidth = viewHeight * width / Math.max(1, height);
    const toLinear = value => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    };

    for (let index = 0; index < count; index += 1) {
      const column = index % columns;
      const row = Math.floor(index / columns);
      const layer = Math.floor(Math.random() * 3) - 1;
      const depth = layer * 1.25 + (Math.random() - 0.5) * 0.65;
      const perspective = (cameraZ - depth) / cameraZ;
      positions[index * 3] = ((column + Math.random()) / columns - 0.5) * viewWidth * perspective;
      positions[index * 3 + 1] = ((row + Math.random()) / rows - 0.5) * viewHeight * perspective;
      positions[index * 3 + 2] = depth;

      const accent = Math.random();
      let red;
      let green;
      let blue;
      if (accent < 0.003) {
        [red, green, blue] = [178, 92, 104];
      } else if (accent < 0.009) {
        [red, green, blue] = [116, 94, 172];
      } else if (accent < 0.03) {
        [red, green, blue] = [72, 118, 181];
      } else {
        red = green = blue = 34 + Math.floor(Math.random() * 154);
      }
      colors[index * 3] = toLinear(red);
      colors[index * 3 + 1] = toLinear(green);
      colors[index * 3 + 2] = toLinear(blue);
      sizes[index] = 0.006 + Math.random() * 0.022;
      opacities[index] = 0.12 + Math.random() * 0.28;
      seeds[index] = Math.random();
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute("aOpacity", new THREE.BufferAttribute(opacities, 1));
    particleGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return { geometry: particleGeometry, viewWidth, viewHeight };
  };

  const animate = () => {
    frameId = 0;
    if (disposed || !inView || document.hidden || !renderer) return;
    frameId = window.requestAnimationFrame(animate);
    const now = performance.now();
    if (lastFrameTime) elapsed += Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;
    pointer.x += (pointerTarget.x - pointer.x) * 0.055;
    pointer.y += (pointerTarget.y - pointer.y) * 0.055;
    pointer.strength += (pointerTarget.strength - pointer.strength) * 0.06;
    material.uniforms.uTime.value = elapsed;
    material.uniforms.uPointer.value.set(pointer.x, pointer.y);
    material.uniforms.uRepel.value = pointer.strength;
    renderer.render(scene, camera);
    if (!host.classList.contains("is-ready")) host.classList.add("is-ready");
  };
  const startAnimation = () => {
    if (inView && !document.hidden && renderer && !frameId) {
      lastFrameTime = 0;
      frameId = window.requestAnimationFrame(animate);
    }
  };
  const stopAnimation = () => {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrameTime = 0;
  };

  const initializeRenderer = THREE => {
    if (disposed) return;
    const fov = 42;
    const cameraZ = 10;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);
    camera.position.z = cameraZ;
    camera.lookAt(0, 0, 0);

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "low-power"
      });
    } catch (error) {
      console.warn("The Kanglei AI particle field could not initialize; showing its white fallback.", error);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.2 : 1.5));
    renderer.setClearColor(0xffffff, 0);
    renderer.domElement.className = "site-particle-canvas";
    host.append(renderer.domElement);

    material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2() },
        uRepel: { value: 0 },
        uViewport: { value: new THREE.Vector2(1, 1) },
        uCameraZ: { value: cameraZ },
        uPixelScale: { value: 1 }
      },
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aOpacity;
        attribute float aSeed;
        uniform float uTime;
        uniform vec2 uPointer;
        uniform float uRepel;
        uniform vec2 uViewport;
        uniform float uCameraZ;
        uniform float uPixelScale;
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          vec3 pos = position;
          float phase = uTime * 0.24 + aSeed * 0.16;
          float broadWave = sin(pos.x * 0.48 + pos.z * 0.24 + phase);
          float crossWave = cos(pos.y * 0.5 - phase * 0.7 + pos.x * 0.12);
          float ridgeWave = sin((pos.x + pos.y * 0.36) * 0.32 - phase * 0.45);
          pos.y += broadWave * 0.38 + ridgeWave * 0.18;
          pos.z += crossWave * 0.42 + ridgeWave * 0.18;
          pos.x += cos(pos.y * 0.42 - phase * 0.3) * 0.1;

          float depthScale = (uCameraZ - pos.z) / uCameraZ;
          vec2 pointerPosition = uPointer * uViewport * 0.5 * depthScale;
          vec2 difference = pos.xy - pointerPosition;
          float distanceSquared = dot(difference, difference);
          float force = exp(-distanceSquared * 1.35) * uRepel;
          pos.xy += difference / max(sqrt(distanceSquared), 0.0001) * force * 0.58;
          pos.z += force * 0.18;

          vec4 viewPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * viewPosition;
          gl_PointSize = clamp(aSize * uPixelScale / max(-viewPosition.z, 0.1), 1.0, 4.0);
          vColor = aColor;
          vOpacity = aOpacity;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float radius = length(gl_PointCoord - vec2(0.5));
          float dotShape = 1.0 - smoothstep(0.18, 0.5, radius);
          gl_FragColor = vec4(vColor, dotShape * vOpacity);
          #include <colorspace_fragment>
        }
      `
    });

    points = new THREE.Points(new THREE.BufferGeometry(), material);
    points.frustumCulled = false;
    scene.add(points);

    const resize = () => {
      if (!renderer || disposed) return;
      const bounds = host.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 640 ? 1.2 : 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const next = createGeometry(THREE, width, height, cameraZ, fov);
      const previous = points.geometry;
      points.geometry = next.geometry;
      geometry = next.geometry;
      previous.dispose();
      material.uniforms.uViewport.value.set(next.viewWidth, next.viewHeight);
      material.uniforms.uPixelScale.value = renderer.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(fov / 2)));
    };
    resize();
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
    } else {
      resizeHandler = resize;
      window.addEventListener("resize", resize, { passive: true });
    }
    if (inView) startAnimation();
  };

  const beginLoading = () => {
    if (loading || disposed) return;
    loading = true;
    import("./three.module.js").then(initializeRenderer).catch(error => {
      console.error("Could not load the Kanglei AI particle field.", error);
    });
  };
  const handleVisibility = () => document.hidden ? stopAnimation() : startAnimation();
  const cleanup = () => {
    disposed = true;
    stopAnimation();
    resizeObserver?.disconnect();
    if (resizeHandler) window.removeEventListener("resize", resizeHandler);
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerout", handlePointerOut);
    window.removeEventListener("pointercancel", handlePointerLeave);
    window.removeEventListener("blur", handlePointerLeave);
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchend", handlePointerLeave);
    document.removeEventListener("visibilitychange", handleVisibility);
    geometry?.dispose();
    material?.dispose();
    renderer?.dispose();
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerout", handlePointerOut, { passive: true });
  window.addEventListener("pointercancel", handlePointerLeave, { passive: true });
  window.addEventListener("blur", handlePointerLeave);
  window.addEventListener("touchmove", handleTouchMove, { passive: true });
  window.addEventListener("touchend", handlePointerLeave, { passive: true });
  document.addEventListener("visibilitychange", handleVisibility);
  window.addEventListener("pagehide", cleanup, { once: true });
  beginLoading();
}

function initializePage() {
  const main = document.querySelector("#main-content");
  const page = main.dataset.page || "home";
  document.body.classList.add("light");
  document.body.classList.toggle("kai-project-page", page === "projects");
  document.querySelector('meta[name="theme-color"]').content = "#f7f8fb";
  renderHeader(page);
  renderFooter();
  main.innerHTML = (pageRenderers[page] || homePage)();
  initializeParticleField();
  if (page !== "article") document.title = `${titles[page] || "Home"} — ${company.name}`;

  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-navigation");
  const header = document.querySelector(".site-header");
  const dropdowns = [...nav.querySelectorAll(".nav-dropdown")];
  const closeDropdowns = () => {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove("open");
      dropdown.querySelector(".nav-dropdown-trigger").setAttribute("aria-expanded", "false");
    });
  };
  const setMenuOpen = open => {
    closeDropdowns();
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  };
  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });
  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector(".nav-dropdown-trigger");
    dropdown.addEventListener("mouseenter", () => trigger.setAttribute("aria-expanded", "true"));
    dropdown.addEventListener("mouseleave", () => {
      if (!dropdown.classList.contains("open")) trigger.setAttribute("aria-expanded", "false");
    });
    trigger.addEventListener("click", () => {
      const open = dropdown.classList.contains("open");
      closeDropdowns();
      dropdown.classList.toggle("open", !open);
      trigger.setAttribute("aria-expanded", String(!open));
    });
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".nav-dropdown")) closeDropdowns();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const focusedDropdown = document.activeElement.closest(".nav-dropdown");
      closeDropdowns();
      if (menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
      } else if (focusedDropdown) {
        const trigger = focusedDropdown.querySelector(".nav-dropdown-trigger");
        trigger.focus();
        trigger.setAttribute("aria-expanded", "false");
      }
      return;
    }
    if (event.key === "Tab" && menuButton.getAttribute("aria-expanded") === "true") {
      const focusable = [...nav.querySelectorAll("a, button")]
        .filter(element => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  });

  let scrollScheduled = false;
  const updateHeaderOnScroll = () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      header.classList.toggle("scrolled", window.scrollY > 12);
      if (window.scrollY > 12) closeDropdowns();
      scrollScheduled = false;
    });
  };
  updateHeaderOnScroll();
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });

  const activeSectionIds = new Set();
  const sectionObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) activeSectionIds.add(entry.target.id);
        else activeSectionIds.delete(entry.target.id);
      });
      const activeSection = [...activeSectionIds]
        .map(id => document.getElementById(id))
        .filter(Boolean)
        .sort((a, b) => Math.abs(a.getBoundingClientRect().top - window.innerHeight * .3) - Math.abs(b.getBoundingClientRect().top - window.innerHeight * .3))[0]?.id;
      nav.querySelectorAll("[data-section-link], [data-section-target]").forEach(link => {
        const isActive = link.dataset.sectionLink === activeSection || link.dataset.sectionTarget === activeSection;
        link.classList.toggle("section-active", isActive);
        if (link.matches("a")) {
          if (isActive) link.setAttribute("aria-current", "location");
          else if (link.getAttribute("aria-current") === "location") link.removeAttribute("aria-current");
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" })
    : null;
  if (sectionObserver) {
    ["services", "technology-ecosystem"].forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) sectionObserver.observe(section);
    });
  }

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  document.querySelectorAll(".local-only-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const note = form.querySelector(".form-note");
      note.textContent = form.dataset.formKind === "career"
        ? "Preview only: nothing was sent, and your resume was not uploaded. An application service must be configured before this form can be used."
        : "Preview only: your enquiry was not sent or stored. A secure contact service must be configured before this form can be used.";
    });
  });
}

initializePage();
