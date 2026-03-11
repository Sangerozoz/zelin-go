const links = [
  {
    title: "GitHub",
    category: "Work",
    desc: "代码仓库、版本管理和 Pages 部署入口。",
    url: "https://github.com/",
  },
  {
    title: "Feishu",
    category: "Work",
    desc: "消息、协作和日常沟通。",
    url: "https://www.feishu.cn/",
  },
  {
    title: "Notion",
    category: "Work",
    desc: "项目笔记、资料整理、长期文档。",
    url: "https://www.notion.so/",
  },
  {
    title: "Figma",
    category: "Create",
    desc: "界面灵感、结构草图、视觉排版。",
    url: "https://www.figma.com/",
  },
  {
    title: "Dribbble",
    category: "Inspire",
    desc: "看视觉案例、排版节奏和交互细节。",
    url: "https://dribbble.com/",
  },
  {
    title: "Awwwards",
    category: "Inspire",
    desc: "找更完整的网页动效和高级参考。",
    url: "https://www.awwwards.com/",
  },
  {
    title: "YouTube",
    category: "Media",
    desc: "教程、演示、背景信息和长内容。",
    url: "https://www.youtube.com/",
  },
  {
    title: "ChatGPT",
    category: "Tools",
    desc: "问答、整理思路、起草文本。",
    url: "https://chatgpt.com/",
  },
  {
    title: "OpenClaw Docs",
    category: "Tools",
    desc: "查 OpenClaw 文档、工具说明和能力边界。",
    url: "https://docs.openclaw.ai/",
  },
];

const tabsContainer = document.getElementById("category-tabs");
const grid = document.getElementById("links-grid");
const searchInput = document.getElementById("search-input");
const template = document.getElementById("link-card-template");
const linkCount = document.getElementById("link-count");

const categories = ["All", ...new Set(links.map((item) => item.category))];
let activeCategory = "All";
let keyword = "";

function renderTabs() {
  tabsContainer.innerHTML = "";

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = `category-tab ${category === activeCategory ? "is-active" : ""}`;
    button.textContent = category;
    button.type = "button";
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
      [item.title, item.category, item.desc, item.url]
        .join(" ")
        .toLowerCase()
        .includes(normalized);

    return inCategory && inSearch;
  });

  linkCount.textContent = `${filtered.length} links`;
  grid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "没有匹配结果。你可以修改 app.js 里的链接数据，或者换个关键词试试。";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((item) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.href = item.url;
    node.querySelector(".link-card__tag").textContent = item.category;
    node.querySelector(".link-card__title").textContent = item.title;
    node.querySelector(".link-card__desc").textContent = item.desc;
    node.querySelector(".link-card__url").textContent = item.url.replace(/^https?:\/\//, "");
    grid.appendChild(node);
  });
}

searchInput.addEventListener("input", (event) => {
  keyword = event.target.value;
  renderCards();
});

renderTabs();
renderCards();
