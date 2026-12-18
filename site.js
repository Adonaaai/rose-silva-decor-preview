const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const header = $("header");
const menu = $(".menu");
const nav = all("#nav a");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.onclick = () => menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) closeMenu();
});
document.addEventListener("focusin", (e) => {
  if (!header.contains(e.target)) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
function syncHeader() {
  header.classList.toggle("scrolled", scrollY > 20);
  const active = nav.findLast((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.33) || nav[0];
  if (!active.hasAttribute("aria-current")) {
    nav.forEach((a) => a.removeAttribute("aria-current"));
    active.setAttribute("aria-current", "location");
  }
}
addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

const general =
  "Olá, Rose! Conheci seus trabalhos pelo site e gostaria de solicitar um orçamento para meu evento.";
const whatsapp = (message) => "https://wa.me/5581987235281?text=" + encodeURIComponent(message);
function inquiry(link, message) {
  link.href = whatsapp(message);
  link.target = "_blank";
  link.rel = "noopener";
}
all(".quote").forEach((a) => inquiry(a, general));
const form = $("form");
form.onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(form);
  let message =
    data.get("Evento") === "Casamento"
      ? "Olá, Rose! Gostaria de conhecer suas opções de decoração para casamento e solicitar um orçamento."
      : general;
  for (let [label, value] of data) {
    if (!value.trim()) continue;
    if (label === "Data") value = value.split("-").reverse().join("/");
    message += `\n${label}: ${value.trim()}`;
  }
  window.open(whatsapp(message), "_blank", "noopener");
};

const filters = all(".filters button");
const categories = Object.fromEntries(filters.map((b) => [b.value, b.textContent]));
const root = "rose-silva-decor-assets-organizados/fotos/";
const accents = {
  visao: "visão",
  recepcao: "recepção",
  cenario: "cenário",
  tematica: "temática",
  tematico: "temático",
  baloes: "balões",
  lacos: "laços",
  luminarias: "luminárias",
  buque: "buquê",
  moveis: "móveis",
  lirios: "lírios",
  cerimonia: "cerimônia",
  cafe: "café",
  salvia: "sálvia",
  botanico: "botânico",
  rustico: "rústico",
  pasteis: "pastéis",
};
for (const project of projects) {
  project.category = project.folder.split("/")[0];
  project.photos = project.images.map((name) => ({
    src: `${root}${project.folder}/${name}.webp`,
    alt:
      project.title +
      " — " +
      name
        .split("-")
        .map((w) => accents[w] || w)
        .join(" "),
  }));
}
function display(img, photo) {
  img.alt = photo.alt;
  img.src = photo.src;
  if (!reduced.matches)
    img.animate(
      [
        { opacity: 0.4, transform: "scale(1.035)" },
        { opacity: 1, transform: "scale(1)" },
      ],
      { duration: 480, easing: "ease-out" },
    );
}
function controls(container, step) {
  container.querySelector(".prev").onclick = () => step(-1);
  container.querySelector(".next").onclick = () => step(1);
  let start;
  container.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches[0];
    },
    { passive: true },
  );
  container.addEventListener("touchend", (e) => {
    const end = e.changedTouches[0];
    const delta = start.clientX - end.clientX;
    if (Math.abs(delta) > 55 && Math.abs(delta) > Math.abs(end.clientY - start.clientY))
      step(Math.sign(delta));
  });
}
const highlights = [
  [0, 2],
  [1, 1],
  [5, 1],
  [3, 1],
];
let slide = 0;
controls($(".feature"), (step) => {
  slide = (slide + step + highlights.length) % highlights.length;
  const [project, detail] = highlights[slide];
  display($(".scene img"), projects[project].photos[0]);
  display($(".detail img"), projects[project].photos[detail]);
  $("#slide").textContent = String(slide + 1).padStart(2, "0");
});

const dialog = $("dialog");
let sequence = [],
  position = 0;
function showPhoto(delta) {
  position = (position + delta + sequence.length) % sequence.length;
  const { project, photo } = sequence[position];
  display($("dialog img"), photo);
  const category = categories[project.category];
  $(".caption").textContent = `${category} · ${project.title}  —  ${position + 1} / ${sequence.length}`;
  inquiry(
    $("dialog a"),
    `Olá, Rose! Vi suas decorações de ${category.toLowerCase()} no site e gostaria de saber mais sobre um projeto semelhante para meu evento. Minha referência: ${photo.alt}.`,
  );
  all("dialog .prev,dialog .next").forEach((b) => (b.hidden = sequence.length === 1));
}
controls(dialog, showPhoto);
dialog.onkeydown = (e) => {
  if (e.key === "ArrowLeft") showPhoto(-1);
  if (e.key === "ArrowRight") showPhoto(1);
};
function dismiss() {
  if (reduced.matches) return dialog.close();
  dialog.classList.add("closing");
  setTimeout(() => {
    dialog.close();
    dialog.classList.remove("closing");
  }, 190);
}
dialog.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
dialog.onclick = (e) => {
  if (e.target === dialog) dismiss();
};
$(".close").onclick = dismiss;

const grid = $(".grid"),
  more = $(".more");
let selection = [];
function appendProjects() {
  const start = grid.childElementCount;
  for (const project of selection.slice(start, start + 6)) {
    const button = document.createElement("button");
    button.className = "project";
    const count = project.photos.length;
    button.innerHTML = `<span class="cover"><img loading="lazy" alt="${project.photos[0].alt}" src="${project.photos[0].src}"></span>
      <strong>${project.title}</strong><small>${categories[project.category]} · ${count} ${count === 1 ? "foto" : "fotos"}</small>`;
    button.onclick = () => {
      position = sequence.findIndex((item) => item.project === project);
      showPhoto(0);
      dialog.showModal();
    };
    grid.append(button);
  }
  more.hidden = grid.childElementCount >= selection.length;
  if (start) grid.children[start].focus();
}
function filter(category) {
  filters.forEach((b) => b.setAttribute("aria-pressed", b.value === category));
  selection = projects.filter((p) => !category || p.category === category);
  sequence = selection.flatMap((project) => project.photos.map((photo) => ({ project, photo })));
  grid.replaceChildren();
  appendProjects();
}
more.onclick = appendProjects;
filters.forEach((b) => (b.onclick = () => filter(b.value)));
all('a[href="#portfolio"]:not([data-category])').forEach((a) => (a.onclick = () => filter("")));
filter("");
all(".list a").forEach((a, i) => {
  if (a.dataset.category) a.onclick = () => filter(a.dataset.category);
  else
    inquiry(
      a,
      `Olá, Rose! Gostaria de saber mais sobre ${a.textContent.toLowerCase()} e solicitar um orçamento.`,
    );
  const cover = () => display($(".services img"), projects[[3, 1, 2, 8, 7, 9, 4, 10][i]].photos[0]);
  a.onfocus = cover;
  a.onmouseenter = cover;
});
if (!reduced.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const frame = target.classList.contains("frame");
      target.animate(
        frame
          ? [{ clipPath: "inset(8% 0 0)" }, { clipPath: "inset(0)" }]
          : [
              { opacity: 0, transform: "translateY(24px)" },
              { opacity: 1, transform: "none" },
            ],
        { duration: 750, easing: "cubic-bezier(.2,.7,.25,1)" },
      );
    }
  });
  all("h2,.frame,form").forEach((el) => observer.observe(el));
}
