document.addEventListener("DOMContentLoaded",()=>{const splash=document.getElementById("splash-screen");const hide=()=>{if(splash)splash.classList.add("is-hidden");document.body.classList.remove("loading")};window.setTimeout(hide,650);setupInteractions();document.body.classList.add("page-ready");const items=document.querySelectorAll(".tab-content,.project-card,.tech-card");if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px -28px 0px"});items.forEach(item=>observer.observe(item))}else items.forEach(item=>item.classList.add("in-view"));setupScrollSpy()});
}, { threshold: 0.08, rootMargin: "0px 0px -28px 0px" });
                revealItems.forEach(item => observer.observe(item));
            } else revealItems.forEach(item => item.classList.add("in-view"));
            setupScrollSpy();
        });

        function setupScrollSpy() {
            const sections = ["home", "projects", "tech"].map(id => document.getElementById(id)).filter(Boolean);
            if (!("IntersectionObserver" in window)) return;
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    document.querySelectorAll(".tab-btn[data-nav]").forEach(btn => btn.classList.toggle("is-current", btn.dataset.nav === entry.target.id));
                });
            }, { rootMargin: "-28% 0px -58% 0px", threshold: 0 });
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
            toast.textContent = message;
            toast.classList.add("show");
            clearTimeout(window.toastTimer);
            window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
        }

        function createRipple(event, element) {
            const rect = element.getBoundingClientRect();
            const point = event.touches ? event.touches[0] : event;
            const size = Math.max(rect.width, rect.height) * .8;
            const ripple = document.createElement("span");
            ripple.className = "ripple";
            ripple.style.width = size + "px";
            ripple.style.height = size + "px";
            ripple.style.left = ((point.clientX || rect.left + rect.width / 2) - rect.left - size / 2) + "px";
            ripple.style.top = ((point.clientY || rect.top + rect.height / 2) - rect.top - size / 2) + "px";
            element.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }

        function setupInteractions() {
            document.querySelectorAll(".pressable").forEach(element => {
                element.addEventListener("pointerdown", event => {
                    element.classList.add("is-pressed");
                    createRipple(event, element);
                });

                ["pointerup", "pointercancel", "pointerleave"].forEach(type => {
                    element.addEventListener(type, () => element.classList.remove("is-pressed"));
                });
            });

            document.querySelectorAll(".project-card").forEach(card => {
                card.addEventListener("click", event => {
                    if (event.target.closest("a, button")) return;

                    document.querySelectorAll(".project-card").forEach(item => {
                        if (item !== card) item.classList.remove("is-selected");
                    });

                    card.classList.toggle("is-selected");
                    card.classList.remove("click-feedback");
                    void card.offsetWidth;
                    card.classList.add("click-feedback");

                    const title = card.querySelector("h3")?.textContent || "Project";
                    showToast(card.classList.contains("is-selected")
                        ? title + " dipilih. Buka tautan di dalam card."
                        : title + " ditutup.");
                });
            });

            document.querySelectorAll(".tech-card").forEach(card => {
                card.addEventListener("click", () => {
                    document.querySelectorAll(".tech-card").forEach(item => {
                        if (item !== card) item.classList.remove("is-selected");
                    });

                    card.classList.toggle("is-selected");
                    const title = card.querySelector("h4")?.textContent || "Teknologi";
                    showToast(card.classList.contains("is-selected") ? title + " dipilih." : title + " ditutup.");
                });
            });

            document.querySelectorAll(".project-link, .tab-btn").forEach(element => {
                element.addEventListener("click", () => {
                    element.classList.remove("click-feedback");
                    void element.offsetWidth;
                    element.classList.add("click-feedback");
                    setTimeout(() => element.classList.remove("click-feedback"), 450);
                });
            });
        }



        // Connect the existing UI to the Vercel Serverless portfolio API.
        async function loadPortfolioData() {
            const status = document.getElementById('api-status');
            try {
                const response = await fetch('/api/portfolio', { headers: { 'Accept': 'application/json' }, cache: 'force-cache' });
                if (!response.ok) throw new Error('API unavailable');
                const data = await response.json();
                document.documentElement.dataset.api = 'online';
                if (status) { status.textContent = 'API: online'; status.classList.add('online'); status.classList.remove('offline'); }
                (data.projects || []).forEach(project => {
                    const card = document.querySelector('[data-project-id="' + project.id + '"]');
                    if (!card) return;
                    const description = card.querySelector('[data-api-description]') || card.querySelector('h3')?.parentElement?.querySelector('p');
                    if (description && project.description) description.textContent = project.description;
                    if (project.status) card.dataset.projectStatus = project.status;
                });
            } catch (_) {
                document.documentElement.dataset.api = 'offline';
                if (status) { status.textContent = 'API: offline'; status.classList.add('offline'); status.classList.remove('online'); }
            }
        }
        loadPortfolioData();

        document.addEventListener("contextmenu", event => {
            if (event.target.tagName === "IMG") event.preventDefault();
        });
