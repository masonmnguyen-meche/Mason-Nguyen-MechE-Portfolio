/* Builds every page from data.js. You normally never need to edit this file. */
const $ = id => document.getElementById(id);
const h = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  kids.flat().forEach(x => { if (x == null || x === false) return; n.append(x.nodeType ? x : document.createTextNode(x)); });
  return n;
};
const ext = (href, text, cls) => h("a", { href, target: "_blank", rel: "noopener", ...(cls ? { class: cls } : {}) }, text);
const page = document.body.dataset.page;
const projHref = id => "project.html?p=" + encodeURIComponent(id);
const byId = id => PROJECTS.find(p => p.id === id);

/* shared nav + footer */
const nav = h("nav", { "aria-label": "Main" });
[["Projects", "index.html", ["home", "project"]], ["Skills", "skills.html", ["skills"]]].forEach(([t, href, on]) => {
  const a = h("a", { href }, t);
  if (on.includes(page)) a.setAttribute("aria-current", "page");
  nav.append(a);
});
$("nav").append(nav);
$("foot").append(
  h("span", {}, "\u00a9 " + new Date().getFullYear() + " " + SITE.name),
  h("a", { href: "mailto:" + SITE.email }, SITE.email),
  SITE.github && ext(SITE.github, "GitHub"),
  SITE.linkedin && ext(SITE.linkedin, "LinkedIn"),
  SITE.resume && ext(SITE.resume, "Resume (PDF)")
);

function home() {
  document.title = SITE.name + " | Mechanical Engineering Portfolio";
  const btns = h("div", { class: "btns" },
    h("a", { class: "btn primary", href: "#projects" }, "View projects"),
    h("a", { class: "btn", href: "skills.html" }, "Skills"),
    SITE.resume && ext(SITE.resume, "Resume (PDF)", "btn"));
  const grid = h("div", { class: "sheets" }, PROJECTS.map(p => {
    const im = (p.images || [])[0];
    return h("a", { class: "card", href: projHref(p.id) },
      h("div", { class: "fig" + (im ? " has" : "") }, im ? h("img", { src: im[0], alt: im[1] }) : "ADD IMAGE"),
      h("div", { class: "body" },
        p.status && h("span", { class: "badge" }, p.status),
        h("h3", {}, p.title), h("p", {}, p.short)),
      h("div", { class: "more" }, "View project \u2192"));
  }));
  $("main").append(
    h("div", { class: "wrap hero" },
      h("div", { class: "dim", "aria-hidden": "true" }, h("span", {}, SITE.label)),
      h("h1", {}, SITE.name), h("p", { class: "role" }, SITE.role), h("p", { class: "lead" }, SITE.intro), btns),
    h("section", { id: "projects" }, h("div", { class: "wrap" },
      h("h2", {}, "Projects"), h("p", { class: "sub" }, "Click a project to see the objective, results, and what I learned."), grid)));
}

function project() {
  const i = PROJECTS.findIndex(p => p.id === new URLSearchParams(location.search).get("p"));
  if (i < 0) {
    $("main").append(h("div", { class: "wrap detail" }, h("h1", {}, "Project not found"), h("a", { class: "back", href: "index.html" }, "\u2190 All projects")));
    return;
  }
  const p = PROJECTS[i], imgs = p.images || [];
  document.title = p.title + " | " + SITE.name;
  const tb = h("div", { class: "tb" });
  [["Role", p.role], ["Tools", p.tools], ["Year", p.year], ["Status", p.status]].filter(x => x[1]).forEach(([k, v]) => tb.append(h("div", {}, h("b", {}, k), v)));
  const sec = (title, node) => node && h("section", {}, h("h2", {}, title), node);
  const list = a => a && a.length ? h("ul", {}, a.map(t => h("li", {}, t))) : null;
  const fig = (im, cls) => h("figure", cls ? { class: cls } : {}, h("img", { src: im[0], alt: im[1] }), im[2] && h("figcaption", {}, im[2]));
  const rest = imgs.slice(1);
  const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
  $("main").append(h("div", { class: "wrap detail" },
    h("a", { class: "back", href: "index.html" }, "\u2190 All projects"),
    p.status && h("div", {}, h("span", { class: "badge" }, p.status)),
    h("h1", {}, p.title), tb,
    imgs[0] && fig(imgs[0], "leadimg"),
    sec("Objective", p.objective && h("p", {}, p.objective)),
    sec("Results", list(p.results)),
    sec("What I learned", list(p.learned)),
    sec("More images", rest.length ? h("div", { class: "gallery" }, rest.map(im => fig(im))) : null),
    (p.repo || p.report) && h("p", { class: "btns", style: "margin-top:28px" }, p.repo && ext(p.repo, "Repository", "btn"), p.report && ext(p.report, "Report", "btn")),
    h("div", { class: "pn" },
      prev ? h("a", { href: projHref(prev.id) }, "\u2190 " + prev.title) : h("span"),
      next ? h("a", { href: projHref(next.id) }, next.title + " \u2192") : h("span"))));
}

function skills() {
  document.title = "Skills | " + SITE.name;
  const body = h("tbody");
  SKILLS.forEach(g => g.items.forEach(([name, ids], k) => {
    const links = ids.map(byId).filter(Boolean).flatMap((p, j) => [j ? ", " : "", h("a", { href: projHref(p.id) }, p.title)]);
    body.append(h("tr", {},
      k === 0 && h("td", { class: "area", rowspan: g.items.length }, g.area),
      h("td", { class: "sk" }, name),
      h("td", {}, links.length ? links : "\u2014")));
  }));
  $("main").append(
    h("div", { class: "wrap pagehead" }, h("p", { class: "who" }, SITE.name), h("h1", {}, "Skills")),
    h("section", {}, h("div", { class: "wrap" },
      h("p", { class: "sub" }, "Each skill links to the projects where I used it."),
      h("div", { class: "tbl" }, h("table", { class: "bom skills" },
        h("thead", {}, h("tr", {}, h("th", {}, "Area"), h("th", {}, "Skill"), h("th", {}, "Used in"))), body)))));
}

({ home, project, skills })[page]();
