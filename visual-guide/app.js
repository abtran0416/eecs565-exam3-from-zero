"use strict";

const { lessons, sources, plan } = window.EECS565;
const practice = window.EXAM3_PRACTICE.flatMap((question, id) => question ? [{ ...question, id }] : []);
const mockQuestions = window.EXAM3_MOCK;
const visualAtlas = window.examVisuals;
const titles = { home: "Study plan", visuals: "Visual atlas", "must-know": "Must know", practice: "Practice & mock", sheet: "Cheat sheet", sources: "Scope & sources" };
const labels = { start: "From zero", db: "Database", network: "Network attacks", controls: "Secure communication", firewalls: "Firewalls", extra: "Supplemental" };
const rules = {
  foundations: "Ask which goal failed: keep it private, keep it correct, keep it reachable, or verify who is talking.",
  database: "A grant gives a permission, a view limits visible data, and a role groups permissions by job.",
  disclosure: "Treat even permitted results as possible disclosure when combined with other facts or queries.",
  identity: "DNS resolves names, DHCP configures the host, ARP finds a local link address, and IP routes between networks.",
  delivery: "A SYN uses one sequence number. Track who replies and what resource runs out before you name an outage.",
  secure: "TLS verifies the server and its key before encrypted application traffic. Trace where plaintext becomes readable.",
  channels: "Use TLS for an app connection, SSH for remote commands, and IPsec for selected IP traffic.",
  firewalls: "Read rules top-down. Stop at the first match. A stateful policy can remember earlier packets."
};
const groups = [
  { topic: "db", label: "Database security", deck: "Lecture 14", description: "Read one record, follow who can see it, and find what a total can reveal.", path: "database", icon: "▦" },
  { topic: "network", label: "Network attacks", deck: "Lecture 15", description: "What does the packet claim? What breaks when a trusted label is wrong?", path: "identity", icon: "⌘" },
  { topic: "controls", label: "Secure communication", deck: "Lecture 16", description: "Who can read the message, and how do you verify who is on the other end?", path: "secure", icon: "◇" },
  { topic: "firewalls", label: "Firewalls", deck: "Lecture 17", description: "Move a rule, trace the same packet, and see why the first match matters.", path: "firewalls", icon: "▥" }
];

const illustrations = {
  foundations: {
    asset: "request-path",
    title: "The path of one request",
    alt: "A laptop connects through a network switch to a server, which has its own connection to a stack of storage disks.",
    points: [
      [14, 54, "Browser", "The laptop sends the question. Imagine a search for a book title."],
      [46, 60, "Network", "The switch in the middle forwards the traffic toward the server."],
      [79, 39, "App and database", "The app handles the request and asks the database for the record."]
    ]
  },
  database: {
    asset: "database-access",
    title: "One badge, different permissions",
    alt: "A staff badge sits in front of two drawers. The upper drawer is open and shows catalog cards. The lower drawer is locked.",
    points: [
      [53, 84, "The staff badge", "Think of the badge as a job role, such as Clerk."],
      [35, 25, "The open drawer", "The Clerk role can read the book catalog. A view can show just the permitted fields."],
      [49, 66, "The locked drawer", "Private loan records require a separate permission. The same badge may grant access to some data only."]
    ]
  },
  disclosure: {
    asset: "aggregate-report",
    title: "A public result can reveal a private answer",
    alt: "Ballots sit above a locked ballot box. Beside it is a green report tile with a check mark.",
    points: [
      [31, 23, "Individual ballots", "Each person fills in one answer."],
      [32, 66, "Closed ballot box", "The report keeps the individual ballots hidden."],
      [79, 51, "Public result", "A group result can still reveal one person’s answer when everybody chose the same thing and you know who was in the group."]
    ]
  },
  identity: {
    asset: "packet-labels",
    title: "A packet is like mail inside mail",
    alt: "A blue envelope holds a green envelope, and the green envelope holds a purple card.",
    points: [
      [30, 71, "Blue outer envelope", "The local frame uses a link address to reach the next device, such as a gateway."],
      [63, 54, "Green inner envelope", "The IP packet carries the destination address that routers use to move it between networks."],
      [49, 45, "Purple card", "The carried part can contain a TCP segment. TCP has port numbers and can carry data from the app."]
    ]
  },
  delivery: {
    asset: "tcp-conversation",
    title: "Two computers agree to start talking",
    alt: "A blue laptop and a green laptop are linked, with three small messages drawn between them.",
    points: [
      [17, 45, "Client", "The computer asking to start the connection."],
      [50, 49, "Three messages", "The handshake goes back and forth. The diagram below shows who sends each message."],
      [83, 44, "Server", "The computer that answers and remembers an unfinished connection for a while."]
    ]
  },
  secure: {
    asset: "protected-message",
    title: "Follow the message through the middle",
    alt: "A letter enters a case at the sender, the case stays closed on the middle conveyor, and the letter is visible again at the receiver.",
    points: [
      [15, 39, "Sender", "The sender starts with readable content, then encrypts it."],
      [50, 49, "Network hop", "The closed case stands for ciphertext. A forwarding device can see it pass, but cannot read the message."],
      [83, 53, "Receiving endpoint", "The receiving endpoint decrypts the content. For HTTPS, this is wherever the TLS connection ends."]
    ]
  },
  channels: {
    asset: "vpn-tunnel",
    title: "A new label carries the old packet",
    alt: "A cutaway shows a green envelope with a tag inside a purple tunnel casing. A separate blue tag is attached to the outside.",
    points: [
      [21, 29, "Blue outer label", "The internet uses the new IP header to route the tunnel packet."],
      [20, 62, "Purple cutaway", "This is the teaching model of the protective tunnel. With ESP encryption, the inner packet is hidden in transit."],
      [67, 59, "Original packet", "The green envelope includes the old IP header. Tunnel mode places the whole original packet inside."]
    ]
  }
};

const view = document.querySelector("#view");
const main = document.querySelector("#main");
const nav = document.querySelector("#side-nav");
const crumb = document.querySelector("#breadcrumb");
const menu = document.querySelector(".menu-toggle");
const state = readProgress();
let route = "";
let activeLesson = null;
let diagramStep = 0;
let drill = null;
let mock = null;
let clockInterval = null;

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem("eecs565-exam3-progress") || "{}");
    return { confidence: saved.confidence || {}, answers: saved.answers || {}, mock: saved.mock || null };
  } catch {
    return { confidence: {}, answers: {}, mock: null };
  }
}

function saveProgress() {
  try {
    localStorage.setItem("eecs565-exam3-progress", JSON.stringify(state));
  } catch {
    // The lesson still works if this browser blocks local storage.
  }
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function button(label, action, extra = "") {
  return `<button type="button" class="button ${extra}" data-action="${esc(action)}">${esc(label)}</button>`;
}

function tag(text, topic = "start") {
  return `<span class="tag" data-topic="${esc(topic)}">${esc(text)}</span>`;
}

function sourceLinks(keys) {
  return keys.map((key) => `<a href="${esc(sources[key].url)}" target="_blank" rel="noopener noreferrer">${esc(sources[key].name)}</a>`).join("");
}

function illustratedScene(scene, hero = false) {
  return `<figure class="illustrated-scene ${hero ? "hero-scene" : "lesson-scene"}">
    <div class="scene-image">
      <img src="images/${scene.asset}.webp" width="1200" height="800" alt="${esc(scene.alt)}" ${hero ? 'fetchpriority="high"' : 'decoding="async"'}>
      ${scene.points.map(([x, y], index) => `<span class="scene-pin" style="--x: ${x}%; --y: ${y}%" aria-hidden="true">${index + 1}</span>`).join("")}
    </div>
    <figcaption class="scene-caption">
      <h2>${esc(scene.title)}</h2>
      <ol class="scene-key" role="list">${scene.points.map(([, , label, explanation], index) => `
        <li><span class="scene-number" aria-hidden="true">${index + 1}</span>
          <div><strong>${esc(label)}</strong>${hero ? "" : `<p>${esc(explanation)}</p>`}</div>
        </li>`).join("")}</ol>
    </figcaption>
  </figure>`;
}

function getRoute() {
  const hash = location.hash.slice(1);
  if (!hash || hash === "main") return "home";
  return hash;
}

function mount() {
  route = getRoute();
  window.clearInterval(clockInterval);
  activeLesson = route.startsWith("lesson/") ? lessons.find((lesson) => lesson.id === route.split("/")[1]) : null;
  const key = route.split("/")[0];
  nav.querySelectorAll("[data-nav]").forEach((link) => {
    const current = link.dataset.nav === (activeLesson?.id || key);
    if (current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  crumb.textContent = activeLesson?.title || titles[key] || "Study plan";
  document.title = `${crumb.textContent} · EECS 565 exam 3`;
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");

  if (activeLesson) {
    diagramStep = 0;
    view.innerHTML = lessonPage(activeLesson);
    paintDiagram();
  } else if (key === "must-know") {
    view.innerHTML = mustKnowPage();
  } else if (key === "visuals") {
    view.innerHTML = atlasPage();
  } else if (key === "sources") {
    view.innerHTML = sourcesPage();
  } else if (key === "sheet") {
    view.innerHTML = sheetPage();
  } else if (key === "practice") {
    paintPractice(route.split("/")[1] || "");
  } else {
    view.innerHTML = homePage();
  }
  if (location.hash !== "#main") {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
  const boardId = activeLesson ? route.split("/")[2] : "";
  const board = boardId && document.getElementById("visual-" + boardId);
  if (board) {
    board.scrollIntoView({ block: "start" });
    board.querySelector("h2")?.focus({ preventScroll: true });
  }
}

function homePage() {
  const complete = lessons.filter((lesson) => lesson.topic !== "extra" && state.confidence[lesson.id] === "clear").length;
  const next = lessons.find((lesson) => lesson.topic !== "extra" && state.confidence[lesson.id] !== "clear") || lessons[0];
  return `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow"><span></span> KU · EECS 565 · exam 3</p>
        <h1>Learn security<br>from zero.</h1>
        <p>Start with a phone, a library website, and a book. See where a question goes, where the answer comes from, and why the trip needs protection.</p>
        <div class="actions">
          <a class="button primary" href="#lesson/foundations">Start from zero</a>
          ${complete > 0 ? `<a class="button hero-secondary" href="#lesson/${esc(next.id)}">Continue studying</a>` : ""}
        </div>
      </div>
      ${illustratedScene(illustrations.foundations, true)}
    </section>
    <section class="exam-strip" aria-label="Exam and study progress">
      <div><strong>Fri, Dec 4</strong><span>During lecture · <a href="#sources">See exam details</a></span></div>
      <div><strong>7 hr 10 min</strong><span>Active study time</span></div>
      <div><strong>${complete}/${lessons.length - 1} lessons</strong><span>Explained on your own</span></div>
    </section>
    <section class="section priority-note">
      <div class="section-head"><h2>Your first hour</h2></div>
      <ol class="beginner-path">
        <li><a href="#lesson/foundations/one-lookup"><span>20 min</span><strong>Ask the library for a book</strong><small>Follow the question from your phone to the answer.</small></a></li>
        <li><a href="#lesson/database/first-table"><span>20 min</span><strong>Read one record</strong><small>See what a row and column are, then decide who can read them.</small></a></li>
        <li><a href="#lesson/disclosure/count-or-total"><span>20 min</span><strong>Count, add, and compare</strong><small>See why two totals can reveal one value. This prepares you for Quiz 8’s written topic.</small></a></li>
      </ol>
    </section>
    <section class="section">
      <div class="section-head"><h2>Four lecture decks</h2><a class="quiet-link" href="#visuals">Browse all visuals</a></div>
      <div class="topic-grid">
        ${groups.map((group) => `<a class="topic-card" href="#lesson/${group.path}" data-topic="${group.topic}">
           ${illustrations[group.path] ? `<img class="topic-art" src="images/${illustrations[group.path].asset}.webp" width="1200" height="800" loading="lazy" decoding="async" alt="">` : `<div class="topic-art policy-art" aria-hidden="true"><span>Packet</span><i></i><span>First match</span></div>`}
          <small>${group.deck}</small>
          <h3>${group.label}</h3><p>${group.description}</p><strong>Open lessons</strong>
        </a>`).join("")}
      </div>
    </section>
    <section class="section plan-section">
      <div class="section-head"><div><p class="kicker">Your study route</p><h2>Your 7-hour study route</h2></div></div>
      <div class="plan-grid">
        ${plan.map(([label, minutes, description, path], index) => `<article class="plan-item">
          <span class="plan-index">${index + 1}</span>
          <div><h3><a href="${path}">${esc(label)}</a></h3><p>${esc(description)}</p></div><span class="duration">${minutes} min</span>
        </article>`).join("")}
      </div>
      <p class="small-note">The first three steps take one hour. Quizzes 7 and 8 close Thursday at 11:59 p.m. Central.</p>
    </section>`;
}

function lessonPage(lesson) {
  const index = lessons.indexOf(lesson);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const confidence = state.confidence[lesson.id];
  const starter = visualAtlas.render(lesson.id, esc, true);
  return `
    <article class="lesson" data-topic="${lesson.topic}">
      <header class="page-intro">
        <div class="meta-row">${tag(lesson.label, lesson.topic)}<span>${lesson.time} min first pass</span></div>
        <h1>${esc(lesson.title)}</h1><p>${esc(lesson.subtitle)}</p>
      </header>
      <p class="purpose"><strong>Why it matters</strong> ${esc(lesson.purpose)}</p>
      ${starter ? `<section class="starter-section" aria-label="Beginner walkthrough">
        ${starter}
        <a class="button secondary starter-next" href="#lesson/${esc(lesson.id)}/main-lesson">Continue to the next picture</a>
      </section>` : ""}
      ${illustrations[lesson.id] ? illustratedScene(illustrations[lesson.id]) : ""}
      <section class="section visual-card" id="visual-main-lesson" aria-label="Interactive visual">
        <div class="visual-heading"><span class="shape-icon" aria-hidden="true">◇</span><div><h2 tabindex="-1">${esc(lesson.visual.title)}</h2><p>${esc(lesson.visual.hint)}</p></div></div>
        <div id="diagram"></div>
      </section>
      <div class="section lab-stack">${visualAtlas.render(lesson.id, esc)}</div>
      <details class="section lesson-glossary">
        <summary>Look up a course term</summary>
        <dl class="term-grid">${lesson.vocab.map(([term, definition]) => `<div><dt>${esc(term)}</dt><dd>${esc(definition)}</dd></div>`).join("")}</dl>
      </details>
      ${lesson.table ? dataTable(lesson.table) : ""}
      <section class="section"><div class="section-head"><div><p class="kicker">Work through a few</p><h2>Same idea, new situation</h2></div></div>
        <div class="examples">${lesson.examples.map(([question, answer], index) => `
          <details class="example"${index === 0 ? " open" : ""}><summary><span class="example-dot" aria-hidden="true">+</span>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}</div>
        <p class="trap"><strong>Common mix-up</strong> ${esc(lesson.trap)}</p>
      </section>
      <section class="section check-card">
        <p class="kicker">Cover the answer first</p><h2>Can you say it back?</h2><p>${esc(lesson.check.prompt)}</p>
        <form id="lesson-check"><label for="lesson-reply">Your explanation</label><textarea id="lesson-reply" required rows="3" placeholder="Type it in your own words…"></textarea><div class="actions"><button class="button primary" type="submit">Compare my answer</button><button class="button secondary" type="button" data-action="show-check">Show model answer</button></div></form>
        <div id="check-answer" hidden aria-live="polite"><p><strong>Model answer.</strong> ${esc(lesson.check.answer)}</p>
          <p class="small-note">Mark it clear if you could explain the reason before looking.</p>
          <div class="actions">
            <button class="button secondary" type="button" data-action="confidence" data-level="clear" aria-pressed="${confidence === "clear"}">I explained it</button>
            <button class="button secondary" type="button" data-action="confidence" data-level="review" aria-pressed="${confidence === "review"}">Revisit this</button>
          </div><p id="confidence-status" class="small-note" aria-live="polite"></p>
        </div>
      </section>
      <section class="section lesson-source"><strong>${esc(lesson.pages)}</strong><div class="source-links">${sourceLinks(lesson.source)}</div></section>
      <div class="page-nav">
        <a class="button secondary" href="${previous ? "#lesson/" + previous.id : "#home"}">${previous ? esc(previous.title) : "Study plan"}</a>
        <div class="actions">${groups.some(({ topic }) => topic === lesson.topic) ? `<a class="button secondary" href="#practice/${lesson.topic}">Practice this topic</a>` : ""}${next ? `<a class="button primary" href="#lesson/${next.id}">Next lesson</a>` : `<a class="button primary" href="#practice">Start practice</a>`}</div>
      </div>
    </article>`;
}

function dataTable(table) {
  return `<section class="section table-card"><h2>${esc(table.caption)}</h2><div class="table-scroll" role="region" tabindex="0" aria-label="${esc(table.caption)}"><table>
    <thead><tr>${table.columns.map((column) => `<th scope="col">${esc(column)}</th>`).join("")}</tr></thead>
    <tbody>${table.rows.map((row) => `<tr>${row.map((cell, index) => index === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>${table.footer ? `<p class="table-foot">${esc(table.footer)}</p>` : ""}</section>`;
}

function paintDiagram() {
  const target = view.querySelector("#diagram");
  const steps = activeLesson.visual.steps;
  const step = steps[diagramStep];
  target.innerHTML = `
    <div class="step-selector" aria-label="Visual steps">
      ${steps.map(({ name }, index) => `<button type="button" class="step-tab" data-action="diagram" data-step="${index}" aria-pressed="${index === diagramStep}"><span>${index + 1}</span> ${esc(name)}</button>`).join("")}
    </div>
    <figure class="flow" aria-live="polite">
      <div class="flow-nodes">
        ${step.nodes.map(([label, value, tone], index) => `
          ${index ? `<div class="flow-edge"><span>${esc(step.edges[index - 1])}</span><i aria-hidden="true"></i></div>` : ""}
          <div class="flow-node ${tone || ""}"><span class="node-pip" aria-hidden="true"></span><strong>${esc(label)}</strong><span>${esc(value)}</span></div>`).join("")}
      </div>
      <figcaption><strong>What to notice</strong> ${esc(step.explain)}</figcaption>
    </figure>
    <div class="visual-controls">
      <button type="button" class="button secondary" data-action="diagram" data-step="${diagramStep - 1}"${diagramStep === 0 ? " disabled" : ""}>Back</button>
      <span>Step ${diagramStep + 1} of ${steps.length}</span>
      <button type="button" class="button secondary" data-action="diagram" data-step="${diagramStep + 1}"${diagramStep === steps.length - 1 ? " disabled" : ""}>Next step</button>
    </div>`;
}

function atlasPage() {
  return `<header class="page-intro"><h1>Visual atlas</h1>
    <p>Pick the picture that answers what you’re stuck on. Change one thing, see what happens, then try the quick check.</p></header>
    <div class="atlas-grid">${lessons.map((lesson) => `<article class="atlas-card" data-topic="${lesson.topic}">
      ${illustrations[lesson.id] ? `<img class="topic-art" src="images/${illustrations[lesson.id].asset}.webp" width="1200" height="800" loading="lazy" decoding="async" alt="">` : ""}
      <h2><a href="#lesson/${lesson.id}">${esc(lesson.title)}</a></h2>
      <ol>${visualAtlas.boards.filter((board) => board.lesson === lesson.id).map((board) => `<li><a href="#lesson/${lesson.id}/${board.id}">${esc(board.title)}</a></li>`).join("")}</ol>
    </article>`).join("")}</div>`;
}

function mustKnowPage() {
  return `<header class="page-intro"><p class="kicker">A quick reset</p><h1>Must know</h1><p>Read each rule once. Cover it, explain it out loud, then check the diagram if a word gets fuzzy.</p></header>
    <div class="must-grid">${lessons.filter((lesson) => lesson.topic !== "extra").map((lesson) => `<article class="panel must-card" data-topic="${lesson.topic}">
      ${tag(lesson.label, lesson.topic)}<h2>${esc(lesson.title)}</h2><p>${esc(rules[lesson.id])}</p><details><summary>Quick check</summary><p>${esc(lesson.check.prompt)}</p><details><summary>Model answer</summary><p>${esc(lesson.check.answer)}</p></details></details><a class="quiet-link" href="#lesson/${lesson.id}">See the visual lesson</a></article>`).join("")}</div>
    <div class="actions section"><a class="button primary" href="#practice">Try mixed practice</a><a class="button secondary" href="#sheet">Open the cheat sheet</a></div>`;
}

function sheetPage() {
  return `<header class="page-intro"><p class="kicker">Two sides · US Letter</p><h1>Exam 3 study sheet</h1><p>Use this two-sided reference while you study. Start with inference, network attack distinctions, and the fields each control checks.</p></header>
    <div class="sheet-layout"><article class="panel sheet-side" data-topic="db"><span class="topic-icon" aria-hidden="true">▦</span><p class="kicker">Front side</p><h2>Database security</h2><p>SQL basics, permissions and delegation, roles, and disclosure.</p></article>
    <article class="panel sheet-side" data-topic="controls"><span class="topic-icon" aria-hidden="true">◇</span><p class="kicker">Back side</p><h2>Network and controls</h2><p>Attack clues, the scope of TLS and IPsec, and firewall rule order.</p></article></div>
    <aside class="scope-note"><strong>Check your instructor’s Exam 3 rule before bringing a sheet.</strong><p>Both earlier exams allowed one double-sided US Letter sheet. Exam 3 note permission and typed-note rules are still unconfirmed.</p></aside>
    <div class="actions section"><a class="button primary" href="cheat-sheet.html">Open printable sheet</a><a class="button secondary" href="cheat-sheet.pdf" download>Download PDF</a><a class="button secondary" href="#sources">See course evidence</a></div>
    <p class="small-note">Print US Letter, two-sided, flip on the long edge. Use the preview to confirm there are two pages.</p>`;
}

function sourcesPage() {
  return `<header class="page-intro"><p class="kicker">Canvas checked December 2, 2026</p><h1>Scope and sources</h1><p>Professor Li confirmed database security plus network attacks and controls. Exam 3 is Friday, Dec 4 during class.</p></header>
    <div class="source-stack">
      <article class="panel"><h2>What the professor confirmed</h2><p>The Dec 2 announcement identifies the topics and points to the Canvas practice quizzes. Both are due Dec 3 at 11:59 p.m. Central. The course schedule places Firewalls on Dec 2 and Web Security on Dec 7.</p><div class="source-links">${sourceLinks(["announcement","schedule","quiz7","quiz8"])}</div></article>
      <article class="panel"><h2>How to prioritize the four decks</h2><p>The database quiz gives inference a written problem and checks permissions and roles in shorter questions. The network quiz checks attack distinctions, source-address filtering, forward secrecy and IPsec transport mode. The posted firewall lecture and assigned reading support studying first-match rules and connection state.</p><div class="source-links">${sourceLinks(["db","net","controls","firewalls","reading","recording","recording6"])}</div></article>
      <article class="panel"><h2>What is still open</h2><p>Exam 1 and 2 ran from noon to 12:50 p.m. Central in Eaton 2 and allowed one double-sided US Letter sheet. Check Canvas for Exam 3’s exact time, room, duration, format, and permitted aids.</p><div class="source-links">${sourceLinks(["announcement","review1","review2"])}</div></article>
    </div>`;
}

function practiceHome() {
  const recent = practice.map(({ id }) => state.answers[id]).filter(Boolean);
  const needsReview = recent.filter((entry) => entry.result !== "clear").length;
  return `<header class="page-intro"><p class="kicker">Try, then check</p><h1>Practice and timed mock</h1><p>Every question is original. Give an answer first, then use the explanation to find exactly where your reasoning changed.</p></header>
    <section class="practice-feature"><div><p class="kicker">Mixed recall</p><h2>${practice.filter((q) => !q.supplemental).length} questions across the four decks</h2><p>Work at your own pace, including short explanations. An answer of “not sure” gives you something to revisit.</p></div><a class="button primary" href="#practice/mixed">Start mixed practice</a></section>
    <section class="section scope-note practice-focus"><h2>Try the skills emphasized in Canvas</h2><p>Start with the original questions on inference, permissions, network distinctions, and firewall decisions. The official quizzes are due Thursday at 11:59 p.m. Central.</p><div class="actions"><a class="button primary" href="#practice/focus">Start priority practice</a></div><div class="source-links">${sourceLinks(["quiz7","quiz8"])}</div></section>
    <div class="topic-grid practice-topics">${groups.map(({ topic, label, icon }) => `<a class="topic-card" data-topic="${topic}" href="#practice/${topic}"><span class="topic-icon" aria-hidden="true">${icon}</span><h3>${label}</h3><p>${practice.filter((q) => q.topic === topic && !q.supplemental).length} questions</p><strong>Practice this topic</strong></a>`).join("")}</div>
    <section class="section utility-grid">
      <article class="panel"><p class="kicker">Simulation · 50 min</p><h2>Timed mock</h2><p>${mockQuestions.length} different questions. Pick the answer, explain your thinking, and review the result once time is up or you submit.</p><a class="button secondary" href="#practice/mock">${state.mock?.status === "running" ? "Resume mock" : "Open the mock"}</a></article>
      <article class="panel"><p class="kicker">Fix the misses</p><h2>Retry questions</h2><p>${needsReview ? `${needsReview} question${needsReview === 1 ? "" : "s"} marked for review.` : "Questions you miss or mark for review collect here."}</p><a class="button secondary" href="#practice/retry">Open retry list</a></article>
    </section>
    <p class="small-note">Your progress is stored in this browser. <a href="#practice/extra">Try ${practice.filter((q) => q.supplemental).length} supplemental questions</a> about network segmentation.</p>`;
}

function buildDrill(mode) {
  const misses = state.answers;
  let questions = practice.filter((q) => !q.supplemental);
  if (mode === "extra") questions = practice.filter((q) => q.supplemental);
  else if (mode === "focus") questions = questions.filter((q) => q.priority);
  else if (mode === "retry") questions = practice.filter((q) => misses[q.id]?.result && misses[q.id].result !== "clear");
  else if (mode !== "mixed") questions = questions.filter((q) => q.topic === mode);
  if (mode === "mixed") {
    const byTopic = groups.map(({ topic }) => questions.filter((q) => q.topic === topic));
    questions = Array.from({ length: Math.max(...byTopic.map((set) => set.length)) }, (_, index) => byTopic.map((set) => set[index]).filter(Boolean)).flat();
  }
  return { mode, questions, index: 0, response: "", feedback: false };
}

function questionInputs(question, value = "", locked = false) {
  if (question.kind === "short") {
    return `<label for="short-answer">Your answer</label><textarea id="short-answer" name="answer" rows="4" ${locked ? "readonly" : ""} placeholder="Use your own words…">${esc(value)}</textarea>`;
  }
  return `<fieldset class="answer-options"><legend>Choose one answer</legend>${question.options.map((option, index) => {
    const raw = question.kind === "mc" ? String(index) : option;
    return `<label class="option"><input type="radio" name="answer" value="${esc(raw)}"${String(value) === raw ? " checked" : ""}${locked ? " disabled" : ""}><span>${esc(option)}</span></label>`;
  }).join("")}</fieldset>`;
}

function modelAnswer(question) {
  return question.kind === "mc" ? question.options[question.answer] : question.answer;
}

function paintPractice(mode) {
  if (mode === "mock") {
    paintMock();
    return;
  }
  if (!["mixed","db","network","controls","firewalls","retry","extra","focus"].includes(mode)) {
    drill = null;
    view.innerHTML = practiceHome();
    return;
  }
  if (!drill || drill.mode !== mode) drill = buildDrill(mode);
  const { questions, index, response, feedback } = drill;
  const name = { mixed: "Mixed practice", db: "Database practice", network: "Network attack practice", controls: "Secure communication practice", firewalls: "Firewall practice", focus: "Priority practice", retry: "Retry questions", extra: "Supplemental practice" }[mode];
  const question = questions[index];

  if (!question) {
    view.innerHTML = `<header class="page-intro"><h1>${name}</h1><p>${questions.length ? "You reached the end of the set." : "There are no questions in this review queue yet."}</p></header><div class="actions"><a class="button primary" href="#practice">Back to practice</a>${questions.length ? button("Restart set","restart-drill","secondary") : ""}</div>`;
    return;
  }
  const correct = feedback && question.kind !== "short" && String(question.answer) === response;
  view.innerHTML = `<header class="page-intro compact"><p class="kicker">${name}</p><h1>Question ${index + 1} of ${questions.length}</h1></header>
    <article class="question-card" data-topic="${question.topic}"><div class="meta-row">${tag(labels[question.topic], question.topic)}<span>${question.kind === "short" ? "Short answer" : question.kind === "tf" ? "True or false" : "Multiple choice"}</span></div>
      <h2>${esc(question.prompt)}</h2>
      <form id="drill-form">${questionInputs(question, response, feedback)}${feedback ? "" : `<div class="actions"><button class="button primary" type="submit">Check answer</button>${button("I’m not sure","unknown","secondary")}</div><p class="small-note" id="drill-error" role="alert" hidden>Choose an answer or write your reasoning first.</p>`}</form>
      ${feedback ? `<div class="practice-result" aria-live="polite"><strong>${question.kind === "short" ? "Model answer" : correct ? "Correct" : "Answer to compare"}</strong><p>${esc(modelAnswer(question))}</p><p>${esc(question.why)}</p><small>${esc(question.source)}</small>
        <div class="actions">${question.kind === "short" ? `${button("I explained it","mark-clear","secondary")}${button("Revisit this","mark-review","secondary")}<span id="drill-status" class="small-note" aria-live="polite"></span>` : ""}</div></div>` : ""}
      <div class="page-nav"><a class="quiet-link" href="#practice">All practice</a>${feedback ? button(index + 1 === questions.length ? "Finish set" : "Next question","next-drill","primary") : ""}</div>
    </article>`;
}

function saveDrillAnswer(response) {
  drill.response = response;
  drill.feedback = true;
  const question = drill.questions[drill.index];
  state.answers[question.id] = {
    result: question.kind !== "short" && String(question.answer) === response ? "clear" : "review"
  };
  saveProgress();
  paintPractice(drill.mode);
  view.querySelector(".practice-result")?.setAttribute("tabindex", "-1");
  view.querySelector(".practice-result")?.focus({ preventScroll: true });
}

function mockActive() {
  mock = state.mock;
  if (!mock || mock.status !== "running") return false;
  if (Date.now() >= mock.deadline) {
    finishMock();
    return false;
  }
  return true;
}

function questionsForMock(attempt) {
  // Attempts from the original guide have no stored question count.
  return mockQuestions.slice(0, attempt.questionCount ?? 15);
}

function paintMock() {
  window.clearInterval(clockInterval);
  if (!mockActive()) {
    if (state.mock?.status === "done") {
      view.innerHTML = mockReview();
      return;
    }
    view.innerHTML = `<header class="page-intro"><p class="kicker">50 min · ${mockQuestions.length} fresh questions</p><h1>Timed mock</h1><p>Use a blank page for working and keep your study guide closed. This site’s timer and question mix are for rehearsal.</p></header>
      <article class="panel"><h2>When you start</h2><p>The clock runs for 50 minutes. Use the numbered buttons to skip and return. Solutions appear after submission or when the clock ends. The time and submitted answers are kept in this browser.</p>
      <div class="actions">${button("Start 50-minute mock","start-mock","primary")}<a class="button secondary" href="#practice">Back to practice</a></div></article>`;
    return;
  }

  const questions = questionsForMock(mock);
  const question = questions[mock.index];
  const done = Object.values(mock.answers).filter((value) => value !== "").length;
  view.innerHTML = `<header class="page-intro compact"><p class="kicker">Timed mock</p><div class="section-head"><h1>Question ${mock.index + 1} of ${questions.length}</h1><div class="timer" id="mock-clock" role="timer" aria-label="Time remaining"></div></div></header>
    <div class="mock-index" aria-label="Mock question navigation">${questions.map((_, index) => `<button type="button" class="step-tab" data-action="mock-jump" data-index="${index}" aria-label="Question ${index + 1}${mock.answers[index] ? ", answered" : ""}" aria-pressed="${index === mock.index}">${index + 1}${mock.answers[index] ? "<span aria-hidden='true'>✓</span>" : ""}</button>`).join("")}</div>
    <article class="question-card" data-topic="${question.topic}"><div class="meta-row">${tag(labels[question.topic], question.topic)}<span>${done} answered</span></div>
      <h2>${esc(question.prompt)}</h2><form id="mock-form">${questionInputs(question, mock.answers[mock.index] || "")}</form>
      <div class="page-nav"><div class="actions">
         <button class="button secondary" type="button" data-action="mock-prev"${mock.index === 0 ? " disabled" : ""}>Previous question</button>
         <button class="button secondary" type="button" data-action="mock-next"${mock.index + 1 === questions.length ? " disabled" : ""}>Next question</button>
      </div>${button("Submit mock","review-mock","primary")}</div>
      <div id="mock-confirm" class="practice-result" hidden><strong>Ready to finish?</strong><p>Submitting closes the timed attempt and shows the answer explanations.</p><div class="actions">${button("Finish and see answers","finish-mock","primary")}${button("Keep working","cancel-review","secondary")}</div></div>
    </article>`;
  setClock();
  clockInterval = window.setInterval(setClock, 1000);
}

function setClock() {
  const clock = view.querySelector("#mock-clock");
  if (!clock) return;
  const seconds = Math.max(0, Math.ceil((mock.deadline - Date.now()) / 1000));
  const minutes = Math.floor(seconds / 60);
  clock.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  clock.classList.toggle("time-low", seconds <= 300);
  if (seconds === 0) {
    stashMockAnswer();
    finishMock();
    paintMock();
  }
}

function stashMockAnswer() {
  const form = view.querySelector("#mock-form");
  if (!form || !mock || mock.status !== "running") return;
  const value = (new FormData(form).get("answer") || "").trim();
  mock.answers[mock.index] = value;
  saveProgress();
}

function finishMock() {
  if (!state.mock) return;
  state.mock.status = "done";
  saveProgress();
  window.clearInterval(clockInterval);
}

function mockReview() {
  const questions = questionsForMock(state.mock);
  const markable = questions.filter((q) => q.kind !== "short").length;
  const score = questions.filter((q, index) => q.kind !== "short" && String(q.answer) === state.mock.answers[index]).length;
  return `<header class="page-intro"><p class="kicker">Mock review</p><h1>${score} of ${markable} choice questions correct</h1><p>Compare your short answers with the models. Mark the main idea you missed or explained only partly, then try the matching lesson check again.</p></header>
   <div class="examples">${questions.map((q, index) => {
    const response = state.mock.answers[index];
    const wasCorrect = q.kind !== "short" && String(q.answer) === response;
    const display = q.kind === "mc" && response !== undefined && response !== "" ? q.options[Number(response)] : response;
    return `<details class="example"><summary><span class="example-dot" aria-hidden="true">${q.kind === "short" ? "◇" : wasCorrect ? "✓" : "!"}</span>${index + 1}. ${esc(q.prompt)}</summary><p><strong>Your answer.</strong> ${esc(display || "No answer")}</p><p><strong>Model.</strong> ${esc(modelAnswer(q))}</p><p>${esc(q.why)} <small>${esc(q.source)}</small></p></details>`;
  }).join("")}</div>
  <div class="page-nav"><a class="button secondary" href="#practice">Back to practice</a>${button("Start a new attempt","reset-mock","secondary")}</div>`;
}

view.addEventListener("click", (event) => {
  const labChoice = event.target.closest("[data-lab-step]");
  if (labChoice) {
    visualAtlas.activate(labChoice, esc);
    return;
  }
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, step, level, index } = target.dataset;
  if (action === "diagram") {
    const next = Number(step);
    if (next < 0 || next >= activeLesson.visual.steps.length) return;
    diagramStep = next;
    paintDiagram();
    view.querySelector(`.step-tab[data-step="${next}"]`).focus({ preventScroll: true });
  } else if (action === "show-check") {
    showLessonAnswer();
  } else if (action === "confidence") {
    state.confidence[activeLesson.id] = level;
    saveProgress();
    view.querySelectorAll("[data-level]").forEach((node) => node.setAttribute("aria-pressed", String(node.dataset.level === level)));
    view.querySelector("#confidence-status").textContent = level === "clear" ? "Saved as explained." : "Saved for another pass.";
  } else if (action === "unknown") {
    saveDrillAnswer("");
  } else if (action === "mark-clear" || action === "mark-review") {
    state.answers[drill.questions[drill.index].id].result = action === "mark-clear" ? "clear" : "review";
    saveProgress();
    view.querySelector("#drill-status").textContent = action === "mark-clear" ? "Saved as explained." : "Saved to retry list.";
  } else if (action === "next-drill" || action === "restart-drill") {
    if (action === "restart-drill") drill = buildDrill(drill.mode);
    else {
      drill.index += 1;
      drill.response = "";
      drill.feedback = false;
    }
    paintPractice(drill.mode);
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  } else if (action === "start-mock") {
    state.mock = { status: "running", deadline: Date.now() + 50 * 60 * 1000, index: 0, answers: {}, questionCount: mockQuestions.length };
    saveProgress();
    paintMock();
  } else if (["mock-jump","mock-next","mock-prev"].includes(action)) {
    stashMockAnswer();
    if (action === "mock-jump") mock.index = Number(index);
    else mock.index += action === "mock-next" ? 1 : -1;
    saveProgress();
    paintMock();
  } else if (action === "review-mock" || action === "cancel-review") {
    const box = view.querySelector("#mock-confirm");
    box.hidden = action === "cancel-review";
    if (!box.hidden) box.querySelector("button").focus();
  } else if (action === "finish-mock") {
    stashMockAnswer();
    finishMock();
    paintMock();
    window.scrollTo(0, 0);
  } else if (action === "reset-mock") {
    state.mock = null;
    mock = null;
    saveProgress();
    paintMock();
  }
});

function showLessonAnswer() {
  const answer = view.querySelector("#check-answer");
  answer.hidden = false;
  answer.tabIndex = -1;
  answer.focus({ preventScroll: true });
}

view.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id === "lesson-check") showLessonAnswer();
  if (event.target.id === "drill-form") {
    const answer = (new FormData(event.target).get("answer") || "").trim();
    if (answer) saveDrillAnswer(answer);
    else view.querySelector("#drill-error").hidden = false;
  }
});

view.addEventListener("input", (event) => {
  if (event.target.form?.id === "mock-form") stashMockAnswer();
});

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});

document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});

document.querySelector("#lesson-nav").innerHTML = lessons.map(({ id, title, topic }) => `<a data-nav="${id}" data-topic="${topic}" href="#lesson/${id}"><span class="rail-topic" aria-hidden="true"></span>${esc(title)}</a>`).join("");
window.addEventListener("hashchange", mount);
mount();
