let projectCatalog = [];
let activeProject = null;

document.addEventListener("DOMContentLoaded", () => {
    const splash = document.getElementById("splash-screen");
    window.setTimeout(() => {
        if (splash) splash.classList.add("is-hidden");
        document.body.classList.remove("loading");
    }, 650);

    setupInteractions();
    document.body.classList.add("page-ready");
    const items = document.querySelectorAll(".tab-content,.project-card,.tech-card");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);
            }
        }), { threshold: .08, rootMargin: "0px 0px -28px 0px" });
        items.forEach(item => observer.observe(item));
    } else items.forEach(item => item.classList.add("in-view"));

    setupScrollSpy();
    setupProjectModal();
    loadPortfolioData();
});

function setupScrollSpy() {
    const sections = ["home", "projects", "tech"].map(id => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll(".tab-btn[data-nav]").forEach(btn => btn.classList.toggle("is-current", btn.dataset.nav === entry.target.id));
        }
    }), { rootMargin: "-28% 0px -58% 0px", threshold: 0 });
    sections.forEach(section => observer.observe(section));
}

function openTab(tabName) {
    const target = document.getElementById(tabName);
    if (!target) return;
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    document.querySelectorAll(".tab-btn[data-nav]").forEach(btn => btn.classList.toggle("is-current", btn.dataset.nav === tabName));
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function createRipple(event, element) {
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * .8;
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = ((event.clientX || rect.left + rect.width / 2) - rect.left - size / 2) + "px";
    ripple.style.top = ((event.clientY || rect.top + rect.height / 2) - rect.top - size / 2) + "px";
    element.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 600);
}

function setupInteractions() {
    document.querySelectorAll(".pressable").forEach(element => {
        element.addEventListener("pointerdown", event => {
            element.classList.add("is-pressed");
            createRipple(event, element);
        });
        ["pointerup", "pointercancel", "pointerleave"].forEach(type => element.addEventListener(type, () => element.classList.remove("is-pressed")));
    });

    document.querySelectorAll(".project-card").forEach(card => {
        card.setAttribute("role", "link");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", "Buka detail " + (card.querySelector("h3")?.textContent || "project"));
        const open = event => {
            if (event.type === "click" && event.target.closest("a, button, input, select, textarea")) return;
            if (event.type === "keydown" && !["Enter", " "].includes(event.key)) return;
            event.preventDefault();
            openProjectById(card.dataset.projectId);
        };
        card.addEventListener("click", open);
        card.addEventListener("keydown", open);
    });

    document.querySelectorAll(".tech-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".tech-card").forEach(item => { if (item !== card) item.classList.remove("is-selected"); });
            card.classList.toggle("is-selected");
            showToast((card.querySelector("h4")?.textContent || "Keahlian") + " dipilih.");
        });
    });

    document.querySelectorAll(".project-link, .tab-btn").forEach(element => element.addEventListener("click", () => {
        element.classList.remove("click-feedback");
        void element.offsetWidth;
        element.classList.add("click-feedback");
        window.setTimeout(() => element.classList.remove("click-feedback"), 450);
    }));
}

function setupProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-modal-close]").forEach(button => button.addEventListener("click", closeProjectModal));
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("is-open")) closeProjectModal();
    });
    window.addEventListener("popstate", syncProjectRoute);
    document.getElementById("project-copy-url")?.addEventListener("click", copyProjectUrl);
}

function projectUrl(project) {
    return window.location.origin + "/?project=" + encodeURIComponent(project.slug);
}

function openProjectById(id) {
    const project = projectCatalog.find(item => item.id === id);
    if (!project) {
        showToast("Detail project belum tersedia.");
        return;
    }
    openProject(project, true);
}

function openProject(project, updateUrl) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;
    activeProject = project;
    document.getElementById("project-modal-title").textContent = project.name || "Project";
    document.getElementById("project-modal-description").textContent = project.description || "Deskripsi project belum tersedia.";
    document.getElementById("project-modal-version").textContent = project.version || "Belum ditentukan";
    document.getElementById("project-modal-category").textContent = project.category || "Project";
    document.getElementById("project-modal-status").textContent = project.status || "Project";
    const list = document.getElementById("project-modal-feature-list");
    list.replaceChildren();
    (project.features || []).forEach(feature => {
        const item = document.createElement("li");
        item.textContent = feature;
        list.appendChild(item);
    });
    if (!list.children.length) {
        const item = document.createElement("li");
        item.textContent = "Informasi fitur akan diperbarui.";
        list.appendChild(item);
    }

    const download = document.getElementById("project-modal-download");
    if (project.links?.download) {
        download.href = project.links.download;
        download.classList.remove("is-disabled");
        download.removeAttribute("aria-disabled");
        download.innerHTML = '<i class="fas fa-download"></i> Download';
    } else {
        download.removeAttribute("href");
        download.classList.add("is-disabled");
        download.setAttribute("aria-disabled", "true");
        download.innerHTML = '<i class="fas fa-clock"></i> Belum tersedia';
    }

    const review = document.getElementById("project-modal-review");
    if (project.links?.review) {
        review.href = project.links.review;
        review.classList.remove("is-disabled");
        review.removeAttribute("aria-disabled");
        review.innerHTML = '<i class="fab fa-tiktok"></i> Lihat review TikTok';
    } else {
        review.removeAttribute("href");
        review.classList.add("is-disabled");
        review.setAttribute("aria-disabled", "true");
        review.innerHTML = '<i class="fab fa-tiktok"></i> Review segera hadir';
    }

    const note = document.getElementById("project-modal-note");
    note.textContent = project.links?.review ? "Bagikan halaman ini agar orang lain bisa melihat detail project." : "Link review TikTok untuk project ini belum ditambahkan.";
    if (updateUrl) history.pushState({ project: project.slug }, "", "/?project=" + encodeURIComponent(project.slug));
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector(".project-modal-panel")?.focus();
}

function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    activeProject = null;
    if (window.location.pathname.startsWith("/project/") || new URLSearchParams(window.location.search).has("project")) history.replaceState({}, "", "/#projects");
    openTab("projects");
}

function syncProjectRoute() {
    const params = new URLSearchParams(window.location.search);
    const querySlug = params.get("project");
    const pathSlug = window.location.pathname.startsWith("/project/")
        ? decodeURIComponent(window.location.pathname.replace(/^\/project\//, "").replace(/\/$/, ""))
        : "";
    const slug = querySlug || pathSlug;
    if (!slug) {
        const modal = document.getElementById("project-modal");
        modal?.classList.remove("is-open");
        modal?.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        activeProject = null;
        return;
    }
    const project = projectCatalog.find(item => item.slug === slug || item.id === slug);
    if (project) openProject(project, false);
    else showToast("Project tidak ditemukan.");
}

async function copyProjectUrl() {
    if (!activeProject) return;
    const url = projectUrl(activeProject);
    try {
        await navigator.clipboard.writeText(url);
        showToast("Link project berhasil disalin.");
    } catch (_) {
        const field = document.createElement("textarea");
        field.value = url;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        showToast(copied ? "Link project berhasil disalin." : url);
    }
}

async function buildFallbackPortfolio() {
    return [...document.querySelectorAll(".project-card[data-project-id]")].map(card => {
        const id = card.dataset.projectId;
        const title = card.querySelector("h3")?.textContent?.trim() || id;
        const description = card.querySelector("h3")?.parentElement?.querySelector("p")?.textContent?.trim() || "";
        const links = [...card.querySelectorAll("a[href]")];
        return {
            id, slug: id, name: title, description,
            version: "Informasi lokal",
            status: card.querySelector(".project-number")?.parentElement?.querySelector("span")?.textContent?.trim() || "Project",
            category: "Project",
            features: [...card.querySelectorAll(".tag")].map(tag => tag.textContent.trim()),
            links: {
                download: links.find(link => /download/i.test(link.textContent))?.href || "",
                review: links.find(link => /tiktok/i.test(link.href))?.href || card.dataset.reviewUrl || ""
            }
        };
    });
}

function normalizeProjectNumbers() {
    const cards = [...document.querySelectorAll(".project-card[data-project-id]")];
    cards.forEach((card, index) => {
        const number = card.querySelector(".project-number");
        if (number) number.textContent = String(index + 1).padStart(2, "0") + " / " + String(cards.length).padStart(2, "0");
    });
}

async function loadPortfolioData() {
    const status = document.getElementById("api-status");
    try {
        const response = await fetch("/api/portfolio", { headers: { Accept: "application/json" }, cache: "no-cache" });
        if (!response.ok) throw new Error("API unavailable");
        const data = await response.json();
        projectCatalog = Array.isArray(data.projects) ? data.projects : [];
        if (!projectCatalog.length) throw new Error("Portfolio data is empty");
        document.documentElement.dataset.api = "online";
        if (status) {
            status.textContent = "API: online";
            status.classList.add("online");
            status.classList.remove("offline");
        }
        normalizeProjectNumbers();
        projectCatalog.forEach(project => {
            const card = document.querySelector('[data-project-id="' + project.id + '"]');
            if (!card) return;
            card.dataset.projectSlug = project.slug;
            card.dataset.projectStatus = project.status || "";
            const description = card.querySelector("h3")?.parentElement?.querySelector("p");
            if (description && project.description) description.textContent = project.description;
            const number = card.querySelector(".project-number");
            if (number) number.textContent = number.textContent.replace(/\d+\s*\/\s*\d+/, String(projectCatalog.indexOf(project) + 1).padStart(2, "0") + " / " + String(projectCatalog.length).padStart(2, "0"));
        });
        syncProjectRoute();
    } catch (_) {
        projectCatalog = buildFallbackPortfolio();
        normalizeProjectNumbers();
        document.documentElement.dataset.api = "offline";
        if (status) {
            status.textContent = "API: offline";
            status.classList.add("offline");
            status.classList.remove("online");
        }
    }
}

// Discourage casual copying and long-press image/text actions on the portfolio.
document.addEventListener("contextmenu", event => event.preventDefault());
document.addEventListener("dragstart", event => event.preventDefault());
document.addEventListener("selectstart", event => {
    if (!event.target.closest("input, textarea, [contenteditable='true']")) event.preventDefault();
});
document.addEventListener("keydown", event => {
    const key = event.key.toLowerCase();
    const command = event.ctrlKey || event.metaKey;
    const blockedShortcut = command && (
        key === "u" || key === "s" ||
        (event.shiftKey && ["i", "j", "c"].includes(key))
    );
    if (event.key === "F12" || blockedShortcut) {
        event.preventDefault();
        event.stopPropagation();
    }
});
