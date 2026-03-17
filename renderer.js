const sectionsContainer = document.getElementById("tool-sections");
const categoryList = document.getElementById("category-list");
const searchInput = document.getElementById("search");
const langSelect = document.getElementById("lang-select");
const addToolBtn = document.getElementById("add-tool-btn");
const modal = document.getElementById("tool-modal");
const modalClose = document.getElementById("modal-close");
const modalCancel = document.getElementById("modal-cancel");
const toolForm = document.getElementById("tool-form");
const toolName = document.getElementById("tool-name");
const toolUrl = document.getElementById("tool-url");
const toolCategory = document.getElementById("tool-category");
const toolIcon = document.getElementById("tool-icon");
const iconPreview = document.getElementById("icon-preview");
const categoryOptions = document.getElementById("category-list-options");

const i18n = {
  en: {
    brand_title: "AI Toolkit",
    brand_subtitle: "One-stop AI tool directory",
    nav_home: "Home",
    nav_tools: "Tools",
    nav_news: "News",
    nav_about: "About",
    lang_label: "Language",
    lang_zh: "Chinese",
    lang_en: "English",
    search_placeholder: "Search tools, categories, keywords",
    category_title: "Categories",
    hero_title: "Discover AI Tools",
    hero_subtitle: "Writing, images, video, office, coding and more",
    pill_hot: "Hot",
    pill_new: "New",
    pill_cn: "China",
    pill_pro: "Pro",
    add_tool: "Add Tool",
    field_name: "Name",
    field_url: "URL",
    field_category: "Category",
    field_icon: "Icon",
    icon_preview: "Icon preview",
    cancel: "Cancel",
    save: "Save",
    more: "More",
    collapse: "Collapse",
    category_hot: "Hot Tools"
  },
  zh: {
    brand_title: "AI 工具箱",
    brand_subtitle: "一站式 AI 工具导航",
    nav_home: "首页",
    nav_tools: "工具",
    nav_news: "资讯",
    nav_about: "关于",
    lang_label: "语言",
    lang_zh: "中文",
    lang_en: "英语",
    search_placeholder: "搜索工具、分类或关键词",
    category_title: "分类导航",
    hero_title: "发现优质 AI 工具",
    hero_subtitle: "覆盖写作、图片、视频、办公、编程等多个场景",
    pill_hot: "热门",
    pill_new: "最新",
    pill_cn: "国产",
    pill_pro: "专业",
    add_tool: "添加工具",
    field_name: "名称",
    field_url: "链接",
    field_category: "分类",
    field_icon: "图标",
    icon_preview: "图标预览",
    cancel: "取消",
    save: "保存",
    more: "更多",
    collapse: "收起",
    category_hot: "热门工具"
  }
};

const categoryLabels = {
  assistant: { en: "Assistant", zh: "助手" },
  search: { en: "Search", zh: "搜索" },
  writing: { en: "Writing", zh: "写作" },
  ppt: { en: "PPT", zh: "PPT" },
  image: { en: "Image", zh: "图像" },
  video: { en: "Video", zh: "视频" },
  office: { en: "Office", zh: "办公" },
  coding: { en: "Coding", zh: "编程" },
  design: { en: "Design", zh: "设计" },
  audio: { en: "Audio", zh: "音频" },
  fun: { en: "Fun", zh: "娱乐" },
  job: { en: "Jobs", zh: "求职" },
  translate: { en: "Translate", zh: "翻译" },
  learning: { en: "Learning", zh: "学习" },
  legal: { en: "Legal", zh: "法律" },
  ecommerce: { en: "E-commerce", zh: "电商" },
  finance: { en: "Finance", zh: "金融" },
  marketing: { en: "Marketing", zh: "营销" },
  llm: { en: "LLM", zh: "大模型" },
  cn: { en: "China", zh: "国产" },
  hub: { en: "Hub", zh: "聚合" }
};

const fallbackTools = [
  {
    name: "ChatGPT",
    url: "https://chat.openai.com/",
    desc: "General assistant and reasoning",
    desc_zh: "通用助手与推理",
    category: "assistant",
    is_hot: true,
    tags: ["assistant", "general"]
  },
  {
    name: "Claude",
    url: "https://claude.ai/",
    desc: "Long context and analysis",
    desc_zh: "长上下文与分析",
    category: "assistant",
    is_hot: true,
    tags: ["analysis", "documents"]
  },
  {
    name: "Gemini",
    url: "https://gemini.google.com/",
    desc: "Google AI assistant",
    desc_zh: "谷歌 AI 助手",
    category: "assistant",
    tags: ["assistant", "google"]
  },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai/",
    desc: "Answer engine with citations",
    desc_zh: "带引用的答案引擎",
    category: "search",
    is_hot: true,
    tags: ["search", "research"]
  },
  {
    name: "Midjourney",
    url: "https://www.midjourney.com/",
    desc: "Image generation",
    desc_zh: "图像生成",
    category: "image",
    is_hot: true,
    tags: ["image", "creative"]
  },
  {
    name: "Runway",
    url: "https://runwayml.com/",
    desc: "Video generation and editing",
    desc_zh: "视频生成与编辑",
    category: "video",
    tags: ["video", "creative"]
  },
  {
    name: "Notion AI",
    url: "https://www.notion.so/product/ai",
    desc: "Workspace assistant",
    desc_zh: "协作工作区助手",
    category: "office",
    tags: ["docs", "writing"]
  },
  {
    name: "Cursor",
    url: "https://www.cursor.com/",
    desc: "AI code editor",
    desc_zh: "AI 代码编辑器",
    category: "coding",
    tags: ["coding", "editor"]
  },
  {
    name: "Poe",
    url: "https://poe.com/",
    desc: "Multi-bot chat hub",
    desc_zh: "多模型聊天聚合",
    category: "hub",
    tags: ["assistant", "hub"]
  },
  {
    name: "Kimi",
    url: "https://kimi.moonshot.cn/",
    desc: "Chinese assistant",
    desc_zh: "中文助手",
    category: "cn",
    tags: ["assistant", "cn"]
  },
  {
    name: "Tongyi",
    url: "https://tongyi.aliyun.com/",
    desc: "Alibaba AI assistant",
    desc_zh: "阿里 AI 助手",
    category: "cn",
    tags: ["assistant", "cn"]
  },
  {
    name: "Doubao",
    url: "https://www.doubao.com/",
    desc: "ByteDance assistant",
    desc_zh: "字节 AI 助手",
    category: "cn",
    tags: ["assistant", "cn"]
  }
];

let allTools = [];
let currentLang = "en";
const expandedCategories = new Set();

function normalizeUrl(rawUrl) {
  if (!rawUrl) return "";
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getI18nText(key) {
  const langPack = i18n[currentLang] || i18n.en;
  return langPack[key] || key;
}

function getToolText(tool) {
  const name = currentLang === "zh" && tool.name_zh ? tool.name_zh : tool.name;
  const desc = currentLang === "zh" && tool.desc_zh ? tool.desc_zh : tool.desc;
  return { name, desc };
}

function displayCategory(category) {
  if (!category) return "";
  if (category === "hot") return getI18nText("category_hot");
  if (categoryLabels[category]) {
    return currentLang === "zh" ? categoryLabels[category].zh : categoryLabels[category].en;
  }
  return category;
}

function groupByCategory(tools) {
  const groups = new Map();
  tools.forEach((tool) => {
    const category = tool.category || "other";
    if (!groups.has(category)) {
      groups.set(category, []);
    }
    groups.get(category).push(tool);
  });
  return groups;
}

function buildCategories(tools) {
  const categories = new Set();
  tools.forEach((tool) => {
    if (tool.category) categories.add(tool.category);
  });
  const list = Array.from(categories).sort((a, b) => a.localeCompare(b));
  return ["hot", ...list];
}

function buildHotTools(tools) {
  return tools.filter((tool) => tool.is_hot);
}

function renderCategories(categories) {
  categoryList.innerHTML = "";
  categories.forEach((category, index) => {
    const item = document.createElement("div");
    item.className = `category-item${index === 0 ? " active" : ""}`;
    item.textContent = displayCategory(category);
    item.addEventListener("click", () => {
      document.querySelectorAll(".category-item").forEach((el) => {
        el.classList.remove("active");
      });
      item.classList.add("active");
      const section = document.getElementById(`section-${category}`);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    categoryList.appendChild(item);
  });
}

function renderToolCard(tool) {
  const { name, desc } = getToolText(tool);
  const card = document.createElement("button");
  card.className = "tool-card";
  card.type = "button";
  const iconHtml = tool.icon_data
    ? `<div class="tool-icon"><img src="${tool.icon_data}" alt="" /></div>`
    : `<div class="tool-icon">${name.slice(0, 1)}</div>`;
  card.innerHTML = `
    ${iconHtml}
    <div>
      <div class="tool-name">${name}</div>
      <div class="tool-desc">${desc || ""}</div>
      <div class="tool-tags">${(tool.tags || []).slice(0, 3).join(" · ")}</div>
    </div>
  `;
  card.addEventListener("click", () => {
    const url = normalizeUrl(tool.url);
    if (url) {
      window.api.openExternal(url);
    }
  });
  return card;
}

function renderSection(category, tools) {
  const section = document.createElement("section");
  section.className = "category-section";
  section.id = `section-${category}`;
  const header = document.createElement("div");
  header.className = "category-header";
  const title = document.createElement("div");
  title.className = "category-title";
  title.textContent = displayCategory(category);
  const more = document.createElement("div");
  more.className = "category-more";
  const isExpanded = expandedCategories.has(category);
  more.textContent = isExpanded ? getI18nText("collapse") : getI18nText("more");
  more.addEventListener("click", () => {
    if (expandedCategories.has(category)) {
      expandedCategories.delete(category);
    } else {
      expandedCategories.add(category);
    }
    renderAllSections();
  });
  header.appendChild(title);
  if (tools.length > 6) {
    header.appendChild(more);
  }
  const grid = document.createElement("div");
  grid.className = "tool-grid";
  const visibleTools = isExpanded ? tools : tools.slice(0, 6);
  visibleTools.forEach((tool) => grid.appendChild(renderToolCard(tool)));
  section.appendChild(header);
  section.appendChild(grid);
  return section;
}

function renderAllSections() {
  sectionsContainer.innerHTML = "";
  const hotTools = buildHotTools(allTools);
  if (hotTools.length) {
    sectionsContainer.appendChild(renderSection("hot", hotTools));
  }
  const groups = groupByCategory(allTools);
  const categories = Array.from(groups.keys()).sort((a, b) => a.localeCompare(b));
  categories.forEach((category) => {
    sectionsContainer.appendChild(renderSection(category, groups.get(category)));
  });
}

function applyFilter() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    renderAllSections();
    return;
  }
  const filtered = allTools.filter((tool) => {
    const { name, desc } = getToolText(tool);
    const categoryLabel = displayCategory(tool.category || "");
    const haystack = `${name} ${desc} ${tool.name} ${tool.desc} ${categoryLabel} ${(tool.tags || []).join(" ")}`.toLowerCase();
    return haystack.includes(query);
  });
  sectionsContainer.innerHTML = "";
  if (filtered.length) {
    const section = renderSection("hot", filtered);
    section.querySelector(".category-title").textContent = getI18nText("nav_tools");
    sectionsContainer.appendChild(section);
  }
}

function applyLanguage() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = getI18nText(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.placeholder = getI18nText(key);
  });
  const zhOption = langSelect.querySelector('option[value="zh"]');
  const enOption = langSelect.querySelector('option[value="en"]');
  if (zhOption) zhOption.textContent = getI18nText("lang_zh");
  if (enOption) enOption.textContent = getI18nText("lang_en");
  renderAllSections();
  renderCategories(buildCategories(allTools));
}

function resolveInitialLang() {
  const saved = localStorage.getItem("lang");
  if (saved && i18n[saved]) {
    return saved;
  }
  return navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function refreshCategoryOptions() {
  const categories = buildCategories(allTools).filter((cat) => cat !== "hot");
  categoryOptions.innerHTML = "";
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    categoryOptions.appendChild(option);
  });
}

function openModal() {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  toolForm.reset();
  iconPreview.innerHTML = `<span>${getI18nText("icon_preview")}</span>`;
}

function updateIconPreview(dataUrl) {
  iconPreview.innerHTML = "";
  const img = document.createElement("img");
  img.src = dataUrl;
  iconPreview.appendChild(img);
}

async function init() {
  const tools = await window.api.getTools();
  const baseTools = tools.length ? tools : fallbackTools;
  allTools = [...baseTools];
  currentLang = resolveInitialLang();
  langSelect.value = currentLang;
  applyLanguage();
  refreshCategoryOptions();
}

searchInput.addEventListener("input", applyFilter);
langSelect.addEventListener("change", () => {
  currentLang = langSelect.value;
  localStorage.setItem("lang", currentLang);
  applyLanguage();
});
addToolBtn.addEventListener("click", () => {
  refreshCategoryOptions();
  openModal();
});
modalClose.addEventListener("click", closeModal);
modalCancel.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

toolIcon.addEventListener("change", () => {
  const file = toolIcon.files && toolIcon.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    updateIconPreview(reader.result);
  };
  reader.readAsDataURL(file);
});

toolForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = toolName.value.trim();
  const url = normalizeUrl(toolUrl.value);
  const category = toolCategory.value.trim();
  const file = toolIcon.files && toolIcon.files[0];
  if (!name || !url || !category || !file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const iconData = reader.result;
    const tool = {
      name,
      name_zh: currentLang === "zh" ? name : undefined,
      url,
      desc: "",
      desc_zh: "",
      tags: [],
      category,
      icon_data: iconData
    };
    window.api.addTool(tool).then(async (result) => {
      if (!result || !result.ok) return;
      const tools = await window.api.getTools();
      const baseTools = tools.length ? tools : fallbackTools;
      allTools = [...baseTools];
      applyFilter();
      refreshCategoryOptions();
      closeModal();
    });
  };
  reader.readAsDataURL(file);
});

init();
