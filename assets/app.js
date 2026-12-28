/**
 * @file app.js
 * @module PluginPortal
 * @description
 * 플러그인 다운로드 포털의 화면 로직. manifest.json 을 읽어 카드 목록을 그린다.
 *
 * 주요 책임:
 * - 한국어 / 영어 전환 (주소의 ?lang= 과 맞춘다)
 * - 검색 · 대분류 · 버전 필터
 * - 카드별 버전 선택과 다운로드 버튼
 *
 * 주요 의존성:
 * - manifest.json: 플러그인 목록 (U4A Workspace 앱도 읽으므로 모양을 바꾸지 않는다)
 * - index.html: 화면 뼈대 (data-i18n 속성이 붙은 곳에 문구를 넣는다)
 *
 * 공개 인터페이스:
 * - 없음 (페이지에서 바로 실행)
 *
 * 여기에 Tailwind 클래스를 새로 쓰면 `npm run build` 를 다시 해야 화면에 나온다.
 */

const I18N = {
    ko: {
        heading: "어떤 플러그인이 필요하세요?",
        subtitle: "U4A Workspace 공식 로컬 AI 및 확장 플러그인 다운로드 포털",
        infocg: "INFOCG 홈페이지",
        u4aSite: "U4A 공식 사이트",
        releases: "전체 릴리즈",
        themeLight: "화이트",
        themeDark: "다크",
        notice: "모든 플러그인은 별도 Python·npm 설치 없이 Windows 설치 파일(.exe) 실행만으로 설치되며, 데이터는 로컬 PC 내부에서만 처리됩니다. 설치 전 U4A Workspace를 종료해 주세요.",
        search: "플러그인 검색",
        searchPh: "이름, 모델, 기능 검색...",
        category: "플러그인 대분류",
        version: "버전",
        allCategories: "전체 대분류",
        allVersions: "전체 버전",
        count: (n) => `플러그인 ${n}개`,
        latest: "최신",
        download: "다운로드",
        comingSoon: "준비 중",
        partsTitle: (n, size) => `파일 ${n}개를 모두 받아 주세요 (${size})`,
        partsHelp: (exe) => `모두 <b>같은 폴더</b>에 받은 뒤 <b>${exe}</b>을 실행하세요. 하나라도 빠지면 설치되지 않습니다.`,
        partInstaller: "설치 파일",
        partData: "데이터",
        empty: "조건에 맞는 플러그인이 없습니다.",
        loadFailed: "플러그인 목록을 불러오지 못했습니다.",
        os: "운영체제",
        ramMin: "최소 RAM",
        ramRec: "권장 RAM",
        disk: "여유공간",
        gpuRec: "권장 GPU",
        gpu: "GPU",
        cpuOnly: "CPU 전용 가능",
        license: "라이선스",
        categories: {
            translator: "로컬 영한 번역 플러그인",
            summarizer: "로컬 문서 요약 플러그인",
            assistant: "코드 보조 플러그인",
            helper: "사용법 도우미 플러그인"
        },
        tiers: { light: "경량", standard: "고품질", high: "최고사양" }
    },
    en: {
        heading: "Which plugin do you need?",
        subtitle: "Official Local AI & Extension Plugin Download Portal for U4A Workspace",
        infocg: "INFOCG Website",
        u4aSite: "U4A Official",
        releases: "All Releases",
        themeLight: "Light",
        themeDark: "Dark",
        notice: "All plugins are self-contained Windows installers (.exe) requiring no Python or npm. All processing stays 100% local on your PC. Please close U4A Workspace before installing.",
        search: "Search Plugins",
        searchPh: "Search by name, model, or feature...",
        category: "Category",
        version: "Version",
        allCategories: "All Categories",
        allVersions: "All Versions",
        count: (n) => (n === 1 ? "1 plugin" : `${n} plugins`),
        latest: "Latest",
        download: "Download",
        comingSoon: "Coming Soon",
        partsTitle: (n, size) => `Download all ${n} files (${size})`,
        partsHelp: (exe) => `Save them in the <b>same folder</b>, then run <b>${exe}</b>. Setup fails if any file is missing.`,
        partInstaller: "Installer",
        partData: "Data",
        empty: "No plugins match your filter.",
        loadFailed: "Failed to load the plugin list.",
        os: "OS",
        ramMin: "Min RAM",
        ramRec: "Rec RAM",
        disk: "Disk",
        gpuRec: "Rec GPU",
        gpu: "GPU",
        cpuOnly: "CPU Supported",
        license: "License",
        categories: {
            translator: "Local EN→KO Translator Plugins",
            summarizer: "Local Document Summarizer Plugins",
            assistant: "Code Assistant Plugins",
            helper: "Usage Helper Plugins"
        },
        tiers: { light: "Light", standard: "High Quality", high: "Pro" }
    }
};

const DOWNLOAD_ICON = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4" aria-hidden="true"><path d="M10 3v10m0 0 4-4m-4 4-4-4M4 17h12"/></svg>`;
const CHEVRON_ICON = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-4 transition-transform group-open:rotate-180" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg>`;

let lang = "ko";
let manifestData = null;

let elRoot = document.getElementById("plugin-root");
let elSearch = document.getElementById("search-input");
let elCategory = document.getElementById("category-select");
let elVersion = document.getElementById("version-select");
let elCount = document.getElementById("result-count");

function getPlugins() {
    return (manifestData && manifestData.plugins) || [];
}

// manifest 의 다국어 값에서 지금 언어를 고르고, 없으면 다른 언어로 대신한다
function pickText(value) {
    if (!value) {
        return "";
    }

    return value[lang] || value.en || value.ko || "";
}

function formatSize(mb) {
    if (!mb) {
        return "";
    }

    return mb >= 1000 ? `${(mb / 1024).toFixed(2)} GB` : `${Math.round(mb)} MB`;
}

function getCategoryLabel(category) {
    let match = getPlugins().find((p) => p.category === category && p.categoryLabel);

    if (match) {
        return pickText(match.categoryLabel) || category;
    }

    return I18N[lang].categories[category] || category;
}

// versions 목록이 없는 옛 형식의 항목도 목록 한 개짜리로 맞춘다
function getPluginVersions(plugin) {
    if (Array.isArray(plugin.versions) && plugin.versions.length > 0) {
        return plugin.versions;
    }

    return [{
        version: plugin.version,
        notes: plugin.notes || null,
        comingSoon: Boolean(plugin.comingSoon),
        download: plugin.download || {}
    }];
}

function populateVersionFilter() {
    let category = elCategory.value || "all";
    let currentVersion = elVersion.value || "all";
    let scoped = getPlugins().filter((p) => category === "all" || p.category === category);
    let versionList = scoped.flatMap((p) => getPluginVersions(p).map((v) => v.version)).filter(Boolean);
    let sorted = Array.from(new Set(versionList)).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

    elVersion.innerHTML = `<option value="all">${I18N[lang].allVersions}</option>` +
        sorted.map((v) => `<option value="${v}">v${v}</option>`).join("");
    elVersion.value = sorted.includes(currentVersion) ? currentVersion : "all";
}

function populateFilters() {
    let currentCategory = elCategory.value || "all";
    let categoryList = Array.from(new Set(getPlugins().map((p) => p.category)));

    elCategory.innerHTML = `<option value="all">${I18N[lang].allCategories}</option>` +
        categoryList.map((c) => `<option value="${c}">${getCategoryLabel(c)}</option>`).join("");
    elCategory.value = categoryList.includes(currentCategory) ? currentCategory : "all";

    populateVersionFilter();
}

function applyStaticText() {
    let text = I18N[lang];

    document.documentElement.lang = lang;

    for (let element of document.querySelectorAll("[data-i18n]")) {
        element.textContent = text[element.dataset.i18n];
    }

    for (let element of document.querySelectorAll("[data-i18n-placeholder]")) {
        element.placeholder = text[element.dataset.i18nPlaceholder];
    }

    for (let element of document.querySelectorAll("[data-i18n-label]")) {
        element.title = text[element.dataset.i18nLabel];
        element.setAttribute("aria-label", element.title);
    }

    for (let button of document.querySelectorAll("button[data-lang]")) {
        button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
}

function matchesFilter(plugin) {
    let category = elCategory.value;
    let version = elVersion.value;
    let keyword = elSearch.value.trim().toLowerCase();

    if (category !== "all" && plugin.category !== category) {
        return false;
    }

    if (version !== "all" && !getPluginVersions(plugin).some((v) => v.version === version)) {
        return false;
    }

    if (!keyword) {
        return true;
    }

    // 화면 언어와 상관없이 두 언어 모두에서 찾는다
    let haystack = [
        plugin.id,
        plugin.category,
        plugin.label && plugin.label.ko,
        plugin.label && plugin.label.en,
        plugin.description && plugin.description.ko,
        plugin.description && plugin.description.en
    ].filter(Boolean).join(" ").toLowerCase();

    return haystack.includes(keyword);
}

function renderMessage(message) {
    return `<p class="rounded-2xl border border-dashed border-line-strong py-12 text-center text-sm text-ink-mute">${message}</p>`;
}

function renderActionButton(plugin, version) {
    let download = version.download || {};

    if (version.comingSoon || plugin.comingSoon || !download.url) {
        return `<span class="rounded-xl bg-sunken px-4 py-2 text-sm font-medium text-ink-mute">${I18N[lang].comingSoon}</span>`;
    }

    let size = download.sizeMb ? `<span class="font-normal opacity-80">${formatSize(download.sizeMb)}</span>` : "";

    return `<a href="${download.url}" rel="noopener" class="inline-flex h-9 items-center gap-2 rounded-xl bg-accent-solid px-4 text-sm font-medium text-white transition hover:bg-accent-hover">${DOWNLOAD_ICON}${I18N[lang].download}${size}</a>`;
}

function renderSpecList(requirements) {
    let text = I18N[lang];
    let specList = [];

    if (requirements.os) {
        specList.push([text.os, requirements.os]);
    }

    if (requirements.minRamGb) {
        specList.push([text.ramMin, `${requirements.minRamGb}GB+`]);
    }

    if (requirements.recommendedRamGb) {
        specList.push([text.ramRec, `${requirements.recommendedRamGb}GB+`]);
    }

    if (requirements.diskSpaceMb) {
        specList.push([text.disk, `${formatSize(requirements.diskSpaceMb)}+`]);
    }

    if (requirements.recommendedGpu) {
        specList.push([text.gpuRec, requirements.recommendedGpu]);
    } else {
        specList.push([text.gpu, text.cpuOnly]);
    }

    return specList.map(([name, value]) =>
        `<div class="flex justify-between gap-3 py-1.5"><dt class="shrink-0 text-ink-mute">${name}</dt><dd class="text-right text-ink-soft">${value}</dd></div>`
    ).join("");
}

// GitHub 는 파일 하나가 2GB 를 넘을 수 없어, 큰 설치 파일은 download.parts 로 나눠 올린다
function getParts(plugin, version) {
    let download = version.download || {};

    return !version.comingSoon && !plugin.comingSoon && Array.isArray(download.parts) ? download.parts : [];
}

function renderParts(parts, totalMb) {
    let text = I18N[lang];
    let rows = parts.map((part, i) => {
        let exe = part.fileName.endsWith(".exe");

        return `<li><a href="${part.url}" rel="noopener" class="flex items-center gap-2 rounded-xl bg-accent-solid px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover">${DOWNLOAD_ICON}<span>${i + 1}. ${exe ? text.partInstaller : text.partData} (${part.fileName.slice(part.fileName.indexOf("-v") + 1)})</span><span class="ml-auto font-normal opacity-80">${formatSize(part.sizeMb)}</span></a></li>`;
    }).join("");
    let exeIndex = parts.findIndex((part) => part.fileName.endsWith(".exe"));

    return `
        <div class="mt-3 flex flex-col gap-2">
            <p class="text-sm font-medium">${text.partsTitle(parts.length, formatSize(totalMb))}</p>
            <ol class="flex flex-col gap-2">${rows}</ol>
            <p class="text-xs leading-relaxed text-ink-mute">${text.partsHelp(`${exeIndex + 1}. ${text.partInstaller}`)}</p>
        </div>
    `;
}

/**
 * 플러그인 카드 하나의 HTML 을 만든다.
 * 필터에서 고른 버전이나 카드에서 고른 버전(selectedIndex)이 바뀌면 카드를 통째로 다시 그린다.
 */
function renderCard(plugin, selectedIndex) {
    let text = I18N[lang];
    let versionList = getPluginVersions(plugin);
    let index = versionList[selectedIndex] ? selectedIndex : 0;
    let version = versionList[index];
    let tier = text.tiers[plugin.tier] || plugin.tier || "";
    let note = pickText(version.notes);
    let parts = getParts(plugin, version);

    let tierBadge = tier
        ? `<span class="rounded-full bg-accent-tint px-2.5 py-0.5 text-xs font-medium text-ink-soft">${tier}</span>`
        : "";

    let versionOptions = versionList.map((v, i) =>
        `<option value="${i}" ${i === index ? "selected" : ""}>v${v.version}${i === 0 ? ` (${text.latest})` : ""}</option>`
    ).join("");

    // 2026-12-07 사용자 지시: 버전이 하나뿐이어도 항상 보여 준다 (앞으로 버전이 쌓인다)
    let versionSelect = `<select aria-label="${text.version}" class="card-version-select dropdown h-9 rounded-xl">${versionOptions}</select>`;

    return `
        <article data-plugin-id="${plugin.id}" class="flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-line-strong hover:shadow-xl hover:shadow-black/5">
            <div class="flex items-center gap-2">
                ${tierBadge}
                <span class="text-xs text-ink-mute">v${version.version}</span>
            </div>
            <h3 class="mt-3 font-serif text-lg leading-snug">${pickText(plugin.label) || plugin.id}</h3>
            <p class="mt-2 text-sm leading-relaxed text-ink-soft">${pickText(plugin.description)}</p>
            ${note ? `<p class="mt-3 border-l-2 border-accent pl-3 text-xs leading-relaxed text-ink-mute">${note}</p>` : ""}
            <dl class="mt-4 mb-5 divide-y divide-line border-y border-line text-xs">${renderSpecList(plugin.requirements || {})}</dl>
            <div class="mt-auto flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-ink-mute">${text.license} ${plugin.license || "-"}</span>
                <div class="flex flex-wrap items-center gap-2">${versionSelect}${parts.length ? "" : renderActionButton(plugin, version)}</div>
            </div>
            ${parts.length ? renderParts(parts, version.download.sizeMb) : ""}
        </article>
    `;
}

function renderCategory(category, pluginList) {
    let versionFilter = elVersion.value;
    let cardList = pluginList.map((plugin) => {
        let index = getPluginVersions(plugin).findIndex((v) => v.version === versionFilter);

        return renderCard(plugin, Math.max(0, index));
    });

    return `
        <details class="group mb-8" open>
            <summary class="flex cursor-pointer list-none items-center gap-2 rounded-lg py-2 select-none [&::-webkit-details-marker]:hidden">
                <h2 class="font-serif text-lg">${getCategoryLabel(category)}</h2>
                <span class="text-sm text-ink-mute">${pluginList.length}</span>
                <span class="ml-auto text-ink-mute">${CHEVRON_ICON}</span>
            </summary>
            <div class="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">${cardList.join("")}</div>
        </details>
    `;
}

function render() {
    if (!manifestData) {
        return;
    }

    let filtered = getPlugins().filter(matchesFilter);

    elCount.textContent = I18N[lang].count(filtered.length);

    if (filtered.length === 0) {
        elRoot.innerHTML = renderMessage(I18N[lang].empty);
        return;
    }

    let grouped = new Map();

    for (let plugin of filtered) {
        if (!grouped.has(plugin.category)) {
            grouped.set(plugin.category, []);
        }

        grouped.get(plugin.category).push(plugin);
    }

    elRoot.innerHTML = Array.from(grouped, ([category, pluginList]) => renderCategory(category, pluginList)).join("");
}

function onCardVersionChange(event) {
    let select = event.target.closest(".card-version-select");

    if (!select) {
        return;
    }

    let card = select.closest("article");
    let plugin = getPlugins().find((p) => p.id === card.dataset.pluginId);

    if (!plugin) {
        return;
    }

    let wrapper = document.createElement("div");

    wrapper.innerHTML = renderCard(plugin, Number(select.value));

    let nextCard = wrapper.firstElementChild;

    card.replaceWith(nextCard);
    // 카드를 새로 그리면 포커스가 사라지므로 버전 선택칸에 다시 둔다
    nextCard.querySelector(".card-version-select").focus();
}

function getLangFromUrl() {
    let value = new URLSearchParams(window.location.search).get("lang");

    return value && value.toLowerCase() === "en" ? "en" : "ko";
}

function setLanguage(nextLang) {
    lang = nextLang === "en" ? "en" : "ko";
    applyStaticText();

    if (!manifestData) {
        return;
    }

    populateFilters();
    render();
}

function onLanguageClick(event) {
    let url = new URL(window.location.href);

    url.searchParams.set("lang", event.currentTarget.dataset.lang);
    window.history.replaceState(null, "", url.toString());
    setLanguage(event.currentTarget.dataset.lang);
}

async function boot() {
    setLanguage(getLangFromUrl());

    try {
        let response = await fetch("./manifest.json", { cache: "no-cache" });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        manifestData = await response.json();
        populateFilters();
        render();
    } catch (err) {
        elRoot.innerHTML = renderMessage(`${I18N[lang].loadFailed} (${err.message})`);
    }
}

for (let button of document.querySelectorAll("button[data-lang]")) {
    button.addEventListener("click", onLanguageClick);
}

window.addEventListener("popstate", () => setLanguage(getLangFromUrl()));
elRoot.addEventListener("change", onCardVersionChange);
elSearch.addEventListener("input", render);
elCategory.addEventListener("change", () => {
    populateVersionFilter();
    render();
});
elVersion.addEventListener("change", render);

boot();
