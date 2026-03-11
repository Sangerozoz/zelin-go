const defaultArt = {
  cover:
    "radial-gradient(circle at 18% 18%, rgba(255, 255, 255, 0.12), transparent 16%), linear-gradient(140deg, #11151d 0%, #151d2d 46%, #35263d 100%)",
  sheen:
    "linear-gradient(120deg, rgba(255, 255, 255, 0.12), transparent 24%, transparent 62%, rgba(255, 255, 255, 0.08))",
  glow: "rgba(126, 169, 255, 0.36)",
  glowSecondary: "rgba(255, 93, 168, 0.22)",
  blobOne:
    "radial-gradient(circle at 32% 32%, rgba(123, 175, 255, 0.92), rgba(24, 48, 108, 0.08) 72%)",
  blobTwo:
    "radial-gradient(circle at 50% 50%, rgba(255, 116, 186, 0.82), rgba(82, 21, 66, 0.06) 72%)",
  fluid:
    "conic-gradient(from 190deg at 50% 50%, rgba(255, 255, 255, 0) 0deg, rgba(126, 169, 255, 0.42) 116deg, rgba(255, 116, 186, 0.34) 222deg, rgba(255, 255, 255, 0) 360deg)",
  mesh:
    "repeating-linear-gradient(140deg, rgba(255, 255, 255, 0.12) 0 1px, transparent 1px 20px), radial-gradient(circle at 70% 24%, rgba(255, 255, 255, 0.18), transparent 24%)",
  ring: "rgba(180, 209, 255, 0.3)",
  meshOpacity: "0.42",
  blobSpeed: "14s",
};

const links = [
  {
    title: "GitHub",
    category: "Work",
    desc: "Repositories, issues, and shipping code.",
    url: "https://github.com/",
    stamp: "GH",
    art: {
      cover:
        "radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.16), transparent 14%), linear-gradient(145deg, #0b1018 0%, #172238 48%, #4a1f4d 100%)",
      glow: "rgba(112, 154, 255, 0.42)",
      glowSecondary: "rgba(255, 95, 176, 0.28)",
      blobOne:
        "radial-gradient(circle at 28% 28%, rgba(115, 165, 255, 0.96), rgba(28, 48, 112, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 46% 46%, rgba(255, 104, 190, 0.82), rgba(86, 18, 73, 0.06) 72%)",
      fluid:
        "conic-gradient(from 205deg at 48% 52%, rgba(255, 255, 255, 0) 0deg, rgba(115, 165, 255, 0.52) 110deg, rgba(255, 104, 190, 0.38) 220deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(140deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 18px), radial-gradient(circle at 72% 24%, rgba(255, 255, 255, 0.18), transparent 24%)",
      ring: "rgba(166, 198, 255, 0.3)",
      meshOpacity: "0.4",
      blobSpeed: "13s",
    },
  },
  {
    title: "Feishu",
    category: "Work",
    desc: "Team chat, docs, and fast sync.",
    url: "https://www.feishu.cn/",
    stamp: "FS",
    art: {
      cover:
        "radial-gradient(circle at 22% 18%, rgba(255, 255, 255, 0.14), transparent 14%), linear-gradient(145deg, #08131b 0%, #11304a 44%, #1f6d75 100%)",
      sheen:
        "linear-gradient(120deg, rgba(255, 255, 255, 0.14), transparent 22%, transparent 58%, rgba(122, 240, 255, 0.12))",
      glow: "rgba(82, 214, 255, 0.42)",
      glowSecondary: "rgba(96, 255, 214, 0.26)",
      blobOne:
        "radial-gradient(circle at 34% 32%, rgba(81, 214, 255, 0.98), rgba(17, 76, 102, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 46%, rgba(110, 255, 223, 0.82), rgba(20, 84, 77, 0.08) 72%)",
      fluid:
        "conic-gradient(from 180deg at 50% 52%, rgba(255, 255, 255, 0) 0deg, rgba(81, 214, 255, 0.5) 120deg, rgba(110, 255, 223, 0.32) 220deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 20px), radial-gradient(circle at 66% 28%, rgba(203, 255, 255, 0.18), transparent 24%)",
      ring: "rgba(143, 244, 255, 0.32)",
      meshOpacity: "0.44",
      blobSpeed: "15s",
    },
  },
  {
    title: "Notion",
    category: "Work",
    desc: "Notes, roadmaps, and archived thinking.",
    url: "https://www.notion.so/",
    stamp: "NO",
    art: {
      cover:
        "radial-gradient(circle at 18% 16%, rgba(255, 255, 255, 0.18), transparent 12%), linear-gradient(145deg, #0d1014 0%, #1b2028 46%, #525b68 100%)",
      sheen:
        "linear-gradient(120deg, rgba(255, 255, 255, 0.16), transparent 24%, transparent 62%, rgba(190, 201, 220, 0.1))",
      glow: "rgba(221, 228, 242, 0.28)",
      glowSecondary: "rgba(146, 156, 180, 0.18)",
      blobOne:
        "radial-gradient(circle at 32% 32%, rgba(234, 239, 248, 0.84), rgba(82, 92, 112, 0.08) 74%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(160, 170, 190, 0.62), rgba(60, 69, 86, 0.04) 72%)",
      fluid:
        "conic-gradient(from 200deg at 52% 50%, rgba(255, 255, 255, 0) 0deg, rgba(220, 226, 240, 0.36) 108deg, rgba(138, 148, 168, 0.22) 232deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0 1px, transparent 1px 18px), radial-gradient(circle at 70% 22%, rgba(255, 255, 255, 0.14), transparent 22%)",
      ring: "rgba(210, 219, 239, 0.26)",
      meshOpacity: "0.34",
      blobSpeed: "16s",
    },
  },
  {
    title: "Figma",
    category: "Create",
    desc: "Interface studies and system work.",
    url: "https://www.figma.com/",
    stamp: "FG",
    art: {
      cover:
        "radial-gradient(circle at 22% 16%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #130d17 0%, #2b1835 44%, #9b4f7b 100%)",
      glow: "rgba(255, 110, 214, 0.42)",
      glowSecondary: "rgba(255, 166, 99, 0.26)",
      blobOne:
        "radial-gradient(circle at 32% 32%, rgba(255, 95, 214, 0.94), rgba(107, 20, 93, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(255, 169, 99, 0.84), rgba(120, 62, 18, 0.08) 72%)",
      fluid:
        "conic-gradient(from 212deg at 48% 54%, rgba(255, 255, 255, 0) 0deg, rgba(255, 95, 214, 0.54) 108deg, rgba(255, 169, 99, 0.4) 216deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 18px), radial-gradient(circle at 68% 24%, rgba(255, 200, 255, 0.16), transparent 22%)",
      ring: "rgba(255, 178, 232, 0.28)",
      meshOpacity: "0.46",
      blobSpeed: "13.5s",
    },
  },
  {
    title: "Framer",
    category: "Create",
    desc: "Site experiments and motion drafts.",
    url: "https://www.framer.com/",
    stamp: "FR",
    art: {
      cover:
        "radial-gradient(circle at 18% 16%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #081019 0%, #0e2446 42%, #3173ff 100%)",
      sheen:
        "linear-gradient(120deg, rgba(255, 255, 255, 0.14), transparent 24%, transparent 58%, rgba(120, 185, 255, 0.14))",
      glow: "rgba(98, 156, 255, 0.44)",
      glowSecondary: "rgba(143, 214, 255, 0.24)",
      blobOne:
        "radial-gradient(circle at 30% 30%, rgba(101, 158, 255, 0.96), rgba(20, 52, 120, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(149, 214, 255, 0.78), rgba(31, 82, 120, 0.06) 72%)",
      fluid:
        "conic-gradient(from 188deg at 48% 52%, rgba(255, 255, 255, 0) 0deg, rgba(101, 158, 255, 0.52) 118deg, rgba(149, 214, 255, 0.34) 228deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(138deg, rgba(255, 255, 255, 0.11) 0 1px, transparent 1px 18px), radial-gradient(circle at 72% 22%, rgba(194, 224, 255, 0.18), transparent 22%)",
      ring: "rgba(167, 209, 255, 0.3)",
      meshOpacity: "0.42",
      blobSpeed: "12.5s",
    },
  },
  {
    title: "Dribbble",
    category: "Inspire",
    desc: "Visual references and composition cues.",
    url: "https://dribbble.com/",
    stamp: "DB",
    art: {
      cover:
        "radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #1a0d17 0%, #442034 44%, #f05b97 100%)",
      glow: "rgba(255, 113, 183, 0.42)",
      glowSecondary: "rgba(255, 173, 214, 0.22)",
      blobOne:
        "radial-gradient(circle at 32% 32%, rgba(255, 120, 190, 0.96), rgba(118, 24, 78, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 50% 50%, rgba(255, 191, 222, 0.68), rgba(112, 39, 83, 0.05) 72%)",
      fluid:
        "conic-gradient(from 214deg at 50% 52%, rgba(255, 255, 255, 0) 0deg, rgba(255, 120, 190, 0.5) 112deg, rgba(255, 191, 222, 0.3) 220deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(140deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 18px), radial-gradient(circle at 72% 22%, rgba(255, 214, 233, 0.16), transparent 22%)",
      ring: "rgba(255, 193, 224, 0.28)",
      meshOpacity: "0.44",
      blobSpeed: "14.5s",
    },
  },
  {
    title: "Awwwards",
    category: "Inspire",
    desc: "Interaction, pacing, and web benchmarks.",
    url: "https://www.awwwards.com/",
    stamp: "AW",
    art: {
      cover:
        "radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #171108 0%, #3c2914 44%, #d79243 100%)",
      sheen:
        "linear-gradient(120deg, rgba(255, 255, 255, 0.14), transparent 20%, transparent 60%, rgba(255, 192, 112, 0.16))",
      glow: "rgba(255, 174, 82, 0.42)",
      glowSecondary: "rgba(255, 223, 144, 0.24)",
      blobOne:
        "radial-gradient(circle at 30% 30%, rgba(255, 170, 80, 0.94), rgba(112, 60, 14, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(255, 223, 139, 0.78), rgba(120, 82, 18, 0.08) 72%)",
      fluid:
        "conic-gradient(from 196deg at 52% 52%, rgba(255, 255, 255, 0) 0deg, rgba(255, 170, 80, 0.5) 118deg, rgba(255, 223, 139, 0.34) 228deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(145deg, rgba(255, 255, 255, 0.11) 0 1px, transparent 1px 18px), radial-gradient(circle at 70% 20%, rgba(255, 236, 195, 0.16), transparent 24%)",
      ring: "rgba(255, 211, 145, 0.3)",
      meshOpacity: "0.4",
      blobSpeed: "15s",
    },
  },
  {
    title: "YouTube",
    category: "Media",
    desc: "Demos, talks, and long-form viewing.",
    url: "https://www.youtube.com/",
    stamp: "YT",
    art: {
      cover:
        "radial-gradient(circle at 18% 16%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #180a0d 0%, #421417 42%, #db2e3c 100%)",
      glow: "rgba(255, 92, 104, 0.42)",
      glowSecondary: "rgba(255, 176, 126, 0.24)",
      blobOne:
        "radial-gradient(circle at 32% 32%, rgba(255, 91, 104, 0.96), rgba(114, 20, 34, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(255, 171, 120, 0.78), rgba(122, 48, 18, 0.08) 72%)",
      fluid:
        "conic-gradient(from 206deg at 48% 54%, rgba(255, 255, 255, 0) 0deg, rgba(255, 91, 104, 0.54) 110deg, rgba(255, 171, 120, 0.34) 220deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 18px), radial-gradient(circle at 72% 22%, rgba(255, 223, 214, 0.14), transparent 22%)",
      ring: "rgba(255, 180, 167, 0.26)",
      meshOpacity: "0.44",
      blobSpeed: "13s",
    },
  },
  {
    title: "ChatGPT",
    category: "Tools",
    desc: "Drafting, iteration, and quick research.",
    url: "https://chatgpt.com/",
    stamp: "AI",
    art: {
      cover:
        "radial-gradient(circle at 20% 16%, rgba(255, 255, 255, 0.14), transparent 12%), linear-gradient(145deg, #081410 0%, #12352d 44%, #2ca086 100%)",
      sheen:
        "linear-gradient(120deg, rgba(255, 255, 255, 0.14), transparent 24%, transparent 60%, rgba(106, 255, 202, 0.12))",
      glow: "rgba(84, 230, 181, 0.4)",
      glowSecondary: "rgba(120, 255, 214, 0.22)",
      blobOne:
        "radial-gradient(circle at 32% 32%, rgba(84, 230, 181, 0.94), rgba(17, 93, 72, 0.08) 72%)",
      blobTwo:
        "radial-gradient(circle at 48% 48%, rgba(139, 255, 222, 0.74), rgba(24, 94, 76, 0.06) 72%)",
      fluid:
        "conic-gradient(from 188deg at 50% 52%, rgba(255, 255, 255, 0) 0deg, rgba(84, 230, 181, 0.5) 122deg, rgba(139, 255, 222, 0.28) 228deg, rgba(255, 255, 255, 0) 360deg)",
      mesh:
        "repeating-linear-gradient(138deg, rgba(255, 255, 255, 0.1) 0 1px, transparent 1px 18px), radial-gradient(circle at 72% 24%, rgba(196, 255, 240, 0.16), transparent 22%)",
      ring: "rgba(167, 255, 223, 0.28)",
      meshOpacity: "0.42",
      blobSpeed: "14s",
    },
  },
];

const tabsContainer = document.getElementById("category-tabs");
const grid = document.getElementById("links-grid");
const searchInput = document.getElementById("search-input");
const template = document.getElementById("link-card-template");
const linkCount = document.getElementById("link-count");
const categoryCount = document.getElementById("category-count");

const categories = ["All", ...new Set(links.map((item) => item.category))];
let activeCategory = "All";
let keyword = "";

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (error) {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}

function formatUrl(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function formatIndex(index) {
  return String(index).padStart(2, "0");
}

function formatEntries(count) {
  return `${count} ${count === 1 ? "entry" : "entries"}`;
}

function applyArtDirection(node, art = {}) {
  const resolvedArt = { ...defaultArt, ...art };
  const styles = {
    "--cover": resolvedArt.cover,
    "--sheen": resolvedArt.sheen,
    "--glow": resolvedArt.glow,
    "--glow-secondary": resolvedArt.glowSecondary,
    "--blob-one": resolvedArt.blobOne,
    "--blob-two": resolvedArt.blobTwo,
    "--fluid": resolvedArt.fluid,
    "--mesh": resolvedArt.mesh,
    "--ring": resolvedArt.ring,
    "--mesh-opacity": resolvedArt.meshOpacity,
    "--blob-speed": resolvedArt.blobSpeed,
  };

  Object.entries(styles).forEach(([property, value]) => {
    node.style.setProperty(property, value);
  });
}

function renderTabs() {
  tabsContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    const isActive = category === activeCategory;

    button.className = `category-tab ${isActive ? "is-active" : ""}`;
    button.textContent = category;
    button.type = "button";
    button.setAttribute("aria-pressed", String(isActive));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderTabs();
      renderCards();
    });

    tabsContainer.appendChild(button);
  });
}

function renderCards() {
  const normalized = keyword.trim().toLowerCase();
  const filtered = links.filter((item) => {
    const inCategory = activeCategory === "All" || item.category === activeCategory;
    const inSearch =
      !normalized ||
      [item.title, item.category, item.desc, item.url, getDomain(item.url)]
        .join(" ")
        .toLowerCase()
        .includes(normalized);

    return inCategory && inSearch;
  });

  linkCount.textContent = formatEntries(filtered.length);
  grid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No results. Adjust the search or update the link data in app.js.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const cover = node.querySelector(".link-card__cover");
    const domain = getDomain(item.url);

    node.href = item.url;
    node.setAttribute("aria-label", `Open ${item.title}`);
    applyArtDirection(node, item.art);

    node.querySelector(".link-card__stamp").textContent = item.stamp;
    node.querySelector(".link-card__index").textContent = formatIndex(index + 1);
    node.querySelector(".link-card__domain").textContent = domain;
    node.querySelector(".link-card__tag").textContent = item.category;
    node.querySelector(".link-card__title").textContent = item.title;
    node.querySelector(".link-card__desc").textContent = item.desc;
    node.querySelector(".link-card__url").textContent = formatUrl(item.url);

    cover.setAttribute("aria-hidden", "true");
    grid.appendChild(node);
  });
}

searchInput.addEventListener("input", (event) => {
  keyword = event.target.value;
  renderCards();
});

categoryCount.textContent = `${categories.length - 1} sections`;

renderTabs();
renderCards();
