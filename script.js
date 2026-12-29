/* =========================================================
   NIXTIO INTERACTIVE DECKS, SMOOTH SCROLL REVEALS,
   DAILY ACTIVITY CARD 3D HOVER & LIVE CHART VISUALIZER
========================================================= */

(function initScrollProgressAndReveals() {
    // 1. Top Scroll Progress Bar
    const bar = document.createElement("div");
    bar.className = "scroll-progress-bar";
    document.body.appendChild(bar);

    function updateProgress() {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        bar.style.width = `${Math.min(100, Math.max(0, pct)).toFixed(2)}%`;
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // 2. Smooth Staggered Scroll Reveals
    const revealTargets = Array.from(
        document.querySelectorAll(
            ".hero-jara-left, .hero-jara-right, .about-poster-left, .about-poster-right, .skills-nixtio-shell, .activity-datasets-head, .activity-card, .bento-card, .edu-cert-card, .edu-resume-card, .edu-cert-preview-card, .contact-card"
        )
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );

        revealTargets.forEach((el, idx) => {
            el.classList.add("reveal-ready");
            el.style.transitionDelay = `${(idx % 4) * 70}ms`;
            observer.observe(el);
        });
    }
})();

/* =========================================================
   DAILY ACTIVITY CARD 3D TILT & SPECULAR SHEEN
========================================================= */

(function initActivityCardPhysics() {
    const cards = Array.from(document.querySelectorAll(".activity-card"));
    cards.forEach((card) => {
        card.addEventListener("pointermove", (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - py) * 7;
            const ry = (px - 0.5) * 9;
            card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
            card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
            card.style.transform = `perspective(900px) translateY(-6px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });

        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });
    });
})();

/* =========================================================
   INTERACTIVE DATA VISUALIZATION MODAL (PROJECTS & BI)
========================================================= */

(function initLiveChartVisualizer() {
    const chartData = {
        hr: {
            title: "HR Workforce Analytics — Live Breakdown",
            subtitle: "20,000+ employee records analyzed across departments & attrition drivers",
            kpis: [
                { label: "Total Records", value: "20,450" },
                { label: "Retention Rate", value: "84.2%" },
                { label: "Avg Satisfaction", value: "4.1 / 5" }
            ],
            bars: [
                { name: "Engineering", pct: 88, text: "88%" },
                { name: "Sales & Growth", pct: 76, text: "76%" },
                { name: "Operations", pct: 82, text: "82%" },
                { name: "HR & Finance", pct: 91, text: "91%" }
            ]
        },
        ecommerce: {
            title: "E-Commerce Analytics — Revenue & Orders",
            subtitle: "Multi-table MySQL + Pandas pipeline across categories & customer cohorts",
            kpis: [
                { label: "Order Fulfillment", value: "96.4%" },
                { label: "Repeat Buyers", value: "41.8%" },
                { label: "SQL Queries", value: "25+" }
            ],
            bars: [
                { name: "Electronics", pct: 92, text: "92%" },
                { name: "Fashion", pct: 84, text: "84%" },
                { name: "Home & Living", pct: 71, text: "71%" },
                { name: "Accessories", pct: 65, text: "65%" }
            ]
        },
        workie: {
            title: "Workie Competitor Analysis — Market Score",
            subtitle: "Coworking pricing, occupancy & amenity benchmarking across competitors",
            kpis: [
                { label: "Competitors", value: "18+" },
                { label: "Price Advantage", value: "+14%" },
                { label: "BI Pages", value: "3 Pages" }
            ],
            bars: [
                { name: "Desk Pricing", pct: 89, text: "89%" },
                { name: "Amenities", pct: 94, text: "94%" },
                { name: "Location Score", pct: 86, text: "86%" },
                { name: "Flexibility", pct: 91, text: "91%" }
            ]
        }
    };

    const backdrop = document.createElement("div");
    backdrop.className = "viz-modal-backdrop";
    backdrop.innerHTML = `
        <div class="viz-modal" role="dialog" aria-modal="true" aria-labelledby="vizModalTitle">
            <div class="viz-modal-head">
                <div>
                    <h3 id="vizModalTitle">Live Analytics</h3>
                    <p id="vizModalSub"></p>
                </div>
                <button type="button" class="viz-modal-close" aria-label="Close chart">✕</button>
            </div>
            <div class="viz-kpi-row" id="vizKpiRow"></div>
            <div class="viz-bars" id="vizBars"></div>
        </div>
    `;
    document.body.appendChild(backdrop);

    const closeBtn = backdrop.querySelector(".viz-modal-close");
    function closeModal() {
        backdrop.classList.remove("is-open");
    }
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    function openVizModal(key) {
        const data = chartData[key] || chartData.hr;
        backdrop.querySelector("#vizModalTitle").textContent = data.title;
        backdrop.querySelector("#vizModalSub").textContent = data.subtitle;

        const kpiRow = backdrop.querySelector("#vizKpiRow");
        kpiRow.innerHTML = data.kpis
            .map((k) => `<div class="viz-kpi-box"><span>${k.label}</span><strong>${k.value}</strong></div>`)
            .join("");

        const barsEl = backdrop.querySelector("#vizBars");
        barsEl.innerHTML = data.bars
            .map(
                (b) => `
                <div class="viz-bar-row">
                    <span>${b.name}</span>
                    <div class="viz-bar-track"><div class="viz-bar-fill" data-pct="${b.pct}"></div></div>
                    <span>${b.text}</span>
                </div>`
            )
            .join("");

        backdrop.classList.add("is-open");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                barsEl.querySelectorAll(".viz-bar-fill").forEach((fill) => {
                    fill.style.width = `${fill.dataset.pct}%`;
                });
            });
        });
    }

    // Attach "Live Chart" button to HR, E-Commerce, and Workie cards
    document.querySelectorAll(".activity-card").forEach((card) => {
        const title = (card.querySelector("h4")?.textContent || "").toLowerCase();
        let key = null;
        if (title.includes("hr")) key = "hr";
        else if (title.includes("e-commerce")) key = "ecommerce";
        else if (title.includes("workie")) key = "workie";

        const drawer = card.querySelector(".activity-hover-drawer");
        if (key && drawer) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "activity-dl-btn viz-trigger-btn";
            btn.textContent = "📊 Live Chart";
            btn.addEventListener("click", () => openVizModal(key));
            drawer.prepend(btn);
        }
    });
})();

/* =========================================================
   NIXTIO INTERACTIVE SKILLS DECK + VIDEO SCROLLING EFFECT
========================================================= */

(function initAllNixtioDecks() {
    function setupDeck(deckId) {
        const deck = document.getElementById(deckId);
        if (!deck) return;

        const section = deck.closest("section");
        const cards = Array.from(deck.querySelectorAll(".nixtio-card"));
        const miniContainer = section.querySelector(`[data-deck-minis="${deckId}"]`) || section.querySelector("#skillsMiniGrid");
        const miniCards = miniContainer ? Array.from(miniContainer.querySelectorAll(".nixtio-mini-card")) : [];
        const filterContainer = section.querySelector(`[data-deck-filters="${deckId}"]`) || section.querySelector(".nixtio-filter-bar");
        const filterPills = filterContainer ? Array.from(filterContainer.querySelectorAll(".nixtio-filter-pill")) : [];
        const prevBtn = section.querySelector(`[data-deck-prev="${deckId}"]`) || section.querySelector("#skillsPrevBtn");
        const nextBtn = section.querySelector(`[data-deck-next="${deckId}"]`) || section.querySelector("#skillsNextBtn");

        let activeFilter = "all";
        let visibleIndices = cards.map((_, i) => i);
        let currentPos = 0;

        function updateDeck() {
            const len = visibleIndices.length;
            if (len === 0) return;

            cards.forEach((card) => {
                card.classList.remove("is-front", "is-back-1", "is-back-2", "is-back-3", "is-hidden-card");
                card.style.transform = "";
                card.style.transition = "";
            });

            visibleIndices.forEach((cardIdx, orderIdx) => {
                const rel = (orderIdx - currentPos + len) % len;
                const card = cards[cardIdx];
                if (rel === 0) card.classList.add("is-front");
                else if (rel === 1) card.classList.add("is-back-1");
                else if (rel === 2) card.classList.add("is-back-2");
                else if (rel === 3) card.classList.add("is-back-3");
                else card.classList.add("is-hidden-card");
            });

            const activeCardIdx = visibleIndices[currentPos];
            miniCards.forEach((mini) => {
                const target = Number(mini.dataset.target);
                const matchesFilter = activeFilter === "all" || mini.dataset.category === activeFilter;
                mini.classList.toggle("is-active", target === activeCardIdx);
                mini.classList.toggle("is-filtered-out", !matchesFilter);
            });
        }

        function stepDeck(delta) {
            const len = visibleIndices.length;
            if (len === 0) return;
            currentPos = (currentPos + delta + len) % len;
            updateDeck();
        }

        cards.forEach((card) => {
            const playBtn = card.querySelector(".nixtio-play-btn");
            if (playBtn) {
                playBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    stepDeck(1);
                });
            }
        });

        if (prevBtn) prevBtn.addEventListener("click", () => stepDeck(-1));
        if (nextBtn) nextBtn.addEventListener("click", () => stepDeck(1));

        miniCards.forEach((mini) => {
            mini.addEventListener("click", () => {
                const target = Number(mini.dataset.target);
                if (activeFilter !== "all" && mini.dataset.category !== activeFilter) {
                    activeFilter = "all";
                    visibleIndices = cards.map((_, i) => i);
                    filterPills.forEach((p) => p.classList.toggle("is-active", p.dataset.filter === "all"));
                }
                const pos = visibleIndices.indexOf(target);
                if (pos !== -1) {
                    currentPos = pos;
                    updateDeck();
                }
            });
        });

        filterPills.forEach((pill) => {
            pill.addEventListener("click", () => {
                activeFilter = pill.dataset.filter || "all";
                filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
                visibleIndices = cards
                    .map((c, idx) => ({ idx, cat: c.dataset.category }))
                    .filter((item) => activeFilter === "all" || item.cat === activeFilter)
                    .map((item) => item.idx);
                currentPos = 0;
                updateDeck();
            });
        });

        let startX = 0;
        let deltaX = 0;
        let dragging = false;

        deck.addEventListener("pointerdown", (e) => {
            if (e.target.closest(".nixtio-play-btn, a, button")) return;
            const front = deck.querySelector(".nixtio-card.is-front");
            if (!front) return;
            dragging = true;
            startX = e.clientX;
            deltaX = 0;
            front.style.transition = "none";
            deck.setPointerCapture(e.pointerId);
        });

        deck.addEventListener("pointermove", (e) => {
            if (!dragging) return;
            const front = deck.querySelector(".nixtio-card.is-front");
            if (!front) return;
            deltaX = e.clientX - startX;
            const rotate = deltaX * 0.045;
            front.style.transform = `translate3d(${deltaX}px, ${Math.abs(deltaX) * 0.06}px, 0) rotate(${rotate}deg)`;
        });

        function endDrag() {
            if (!dragging) return;
            dragging = false;
            const front = deck.querySelector(".nixtio-card.is-front");
            if (front) {
                front.style.transition = "";
                front.style.transform = "";
            }
            if (Math.abs(deltaX) > 65) {
                stepDeck(deltaX < 0 ? 1 : -1);
            }
            deltaX = 0;
        }

        deck.addEventListener("pointerup", endDrag);
        deck.addEventListener("pointercancel", endDrag);

        updateDeck();
    }

    setupDeck("skillsDeck");

    const scrollSections = Array.from(document.querySelectorAll("#skills"));
    function updateAllVideoScrollEffects() {
        const vh = window.innerHeight || 800;
        scrollSections.forEach((sec) => {
            const rect = sec.getBoundingClientRect();
            const progress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
            sec.style.setProperty("--video-scroll-y", `${(progress * -18).toFixed(2)}px`);
        });
    }

    window.addEventListener("scroll", updateAllVideoScrollEffects, { passive: true });
    updateAllVideoScrollEffects();
})();


/* =========================================================
   INTERACTIVE CERTIFICATE PREVIEW SWITCHER + 3D TABLET GSAP
========================================================= */

(function initCertPreviewSwitcher() {
    const cards = Array.from(document.querySelectorAll(".edu-cert-card[data-pdf], .edu-resume-card[data-pdf]"));
    const iframe = document.getElementById("eduCertIframe");
    const titleEl = document.getElementById("eduPreviewTitle");
    const tablet = document.getElementById("certTablet3D");
    const stage = document.getElementById("certTabletStage");

    if (cards.length && iframe && titleEl) {
        cards.forEach((card) => {
            card.style.cursor = "pointer";
            card.addEventListener("click", (e) => {
                if (e.target.closest("a")) return;
                cards.forEach((c) => c.classList.remove("is-active"));
                card.classList.add("is-active");
                iframe.src = `${card.dataset.pdf}#toolbar=0&navpanes=0&view=Fit`;
                titleEl.textContent = card.dataset.title || "Certificate Preview";

                if (typeof gsap !== "undefined" && tablet) {
                    gsap.fromTo(
                        tablet,
                        { rotateY: -8, scale: 0.97 },
                        { rotateY: 0, scale: 1, duration: 0.55, ease: "power3.out" }
                    );
                }
            });
        });
    }

    if (tablet && stage) {
        if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);
            gsap.fromTo(
                tablet,
                { rotateY: -18, rotateX: 10, scale: 0.9, opacity: 0.5 },
                {
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 1.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: stage,
                        start: "top 82%",
                        end: "top 35%",
                        scrub: 0.8
                    }
                }
            );
        }

        stage.addEventListener("pointermove", (e) => {
            const rect = stage.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rx = (0.5 - py) * 10;
            const ry = (px - 0.5) * 12;
            tablet.style.setProperty("--tgx", `${(px * 100).toFixed(1)}%`);
            tablet.style.setProperty("--tgy", `${(py * 100).toFixed(1)}%`);
            tablet.style.transform = `perspective(1800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        });

        stage.addEventListener("pointerleave", () => {
            tablet.style.transform = "";
        });
    }
})();


/* =========================================================
   GET IN TOUCH TABLET 3-SECOND AUTO-SLIDER
========================================================= */

(function initContactTabletSlider() {
    const tablet = document.getElementById("contactTablet");
    if (!tablet) return;

    const slides = Array.from(tablet.querySelectorAll(".tablet-slide"));
    const pills = Array.from(document.querySelectorAll("#contactSlidePills .brand-pill"));
    const timerFill = document.getElementById("tabletTimerFill");
    if (!slides.length) return;

    let current = 0;
    let paused = false;
    let timerId = null;

    function restartProgressBar() {
        if (!timerFill) return;
        timerFill.style.transition = "none";
        timerFill.style.width = "0%";
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                timerFill.style.transition = "width 3s linear";
                timerFill.style.width = "100%";
            });
        });
    }

    function showSlide(idx) {
        current = (idx + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
        pills.forEach((p, i) => p.classList.toggle("is-active", i === current));
        restartProgressBar();
    }

    function startAuto() {
        clearInterval(timerId);
        restartProgressBar();
        timerId = setInterval(() => {
            if (!paused) showSlide(current + 1);
        }, 3000);
    }

    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            showSlide(Number(pill.dataset.slide));
            startAuto();
        });
    });

    tablet.addEventListener("mouseenter", () => {
        paused = true;
    });
    tablet.addEventListener("mouseleave", () => {
        paused = false;
        restartProgressBar();
    });

    startAuto();
})();


/* =========================================================
   STILLWAY CURVED-ARC CONTACT TABLET CAROUSEL (3-SEC + SCROLL)
========================================================= */

(function initStillwayContactArc() {
    const tablet = document.getElementById("contactTablet");
    if (!tablet) return;

    const cards = Array.from(tablet.querySelectorAll(".arc-card"));
    const pills = Array.from(document.querySelectorAll("#contactSlidePills .brand-pill"));
    const counterEl = document.getElementById("stillwayCounter");
    const labelEl = document.getElementById("stillwayActiveLabel");
    if (!cards.length) return;

    const labels = [
        "• Instagram • @vamp_nish",
        "• LinkedIn • Nishtha Saraf",
        "• GitHub • sarafnishtha143-nish",
        "• YouTube • @vamp_nish",
        "• Email • sarafnishtha143@gmail.com"
    ];

    const posClasses = ["is-center", "is-right-1", "is-right-2", "is-left-2", "is-left-1"];
    let current = 0;
    let paused = false;

    function renderArc(idx) {
        current = (idx + cards.length) % cards.length;
        cards.forEach((card, i) => {
            card.classList.remove(...posClasses);
            const rel = (i - current + cards.length) % cards.length;
            card.classList.add(posClasses[rel]);
        });
        pills.forEach((p, i) => p.classList.toggle("is-active", i === current));
        if (counterEl) counterEl.textContent = `0${current + 1} / 0${cards.length}`;
        if (labelEl) labelEl.textContent = labels[current] || "";
    }

    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            renderArc(Number(pill.dataset.slide));
        });
    });

    tablet.addEventListener("mouseenter", () => {
        paused = true;
    });
    tablet.addEventListener("mouseleave", () => {
        paused = false;
    });

    setInterval(() => {
        if (!paused) renderArc(current + 1);
    }, 3000);

    renderArc(0);
})();


/* =========================================================
   PER-PAGE SCROLL TRANSITION & SIDE DOT NAVIGATOR
========================================================= */

(function initPageByPageScrollEffect() {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (!sections.length) return;

    // Create side dot navigator
    const navDots = document.createElement("nav");
    navDots.className = "page-scroll-dots";
    navDots.setAttribute("aria-label", "Page sections");

    const dotMap = new Map();
    sections.forEach((sec, idx) => {
        if (idx > 0) sec.classList.add("section-scroll-pending");
        else sec.classList.add("section-scroll-active");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "page-scroll-dot" + (idx === 0 ? " is-current" : "");
        btn.title = sec.id.charAt(0).toUpperCase() + sec.id.slice(1);
        btn.setAttribute("aria-label", `Scroll to ${sec.id}`);
        btn.addEventListener("click", () => {
            sec.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        navDots.appendChild(btn);
        dotMap.set(sec.id, btn);
    });

    document.body.appendChild(navDots);

    if ("IntersectionObserver" in window) {
        const secObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove("section-scroll-pending");
                        entry.target.classList.add("section-scroll-active");

                        dotMap.forEach((dot) => dot.classList.remove("is-current"));
                        const activeDot = dotMap.get(entry.target.id);
                        if (activeDot) activeDot.classList.add("is-current");
                    }
                });
            },
            { threshold: 0.22 }
        );

        sections.forEach((sec) => secObserver.observe(sec));
    }
})();


/* =========================================================
   TRIGGER 3D BOOK PAGE-FLIP ON NAV / DOT NAVIGATION
========================================================= */

(function initBookFlipNavTrigger() {
    function triggerFlip(targetId) {
        const target = document.getElementById(targetId);
        if (!target) return;
        target.classList.remove("page-turning");
        void target.offsetWidth;
        target.classList.add("page-turning");
        setTimeout(() => target.classList.remove("page-turning"), 900);
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", () => {
            const id = link.getAttribute("href").slice(1);
            if (id) triggerFlip(id);
        });
    });

    document.querySelectorAll(".page-scroll-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
            const id = (dot.getAttribute("aria-label") || "").replace("Scroll to ", "");
            if (id) triggerFlip(id);
        });
    });
})();


/* =========================================================
   INTERACTIVE BEIGE PARTICLE TEXT IN FOOTER ("NISHTHA SARAF")
========================================================= */

(function initFooterParticleText() {
    const wrap = document.getElementById("footerParticleWrap");
    const canvas = document.getElementById("footerParticleCanvas");
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let particles = [];
    let rafId = null;
    const pointer = { x: -9999, y: -9999, radius: 90 };

    function buildParticles() {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(320, Math.floor(rect.width));
        const height = Math.max(80, Math.floor(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const fontSize = Math.min(Math.max(42, width * 0.115), 132);
        ctx.font = `700 ${fontSize}px "Dancing Script", cursive`;
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, "#E8D5C4");
        grad.addColorStop(0.5, "#F3E5D8");
        grad.addColorStop(1, "#D2B49A");
        ctx.fillStyle = grad;
        ctx.fillText("Nishtha Saraf", width * 0.5, height * 0.52);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        const step = Math.max(2, Math.round(2.8 * dpr));
        particles = [];

        for (let py = 0; py < canvas.height; py += step) {
            for (let px = 0; px < canvas.width; px += step) {
                const idx = (py * canvas.width + px) * 4;
                const alpha = imgData[idx + 3];
                if (alpha > 120) {
                    const tx = px / dpr;
                    const ty = py / dpr;
                    const r = imgData[idx];
                    const g = imgData[idx + 1];
                    const b = imgData[idx + 2];
                    particles.push({
                        x: tx + (Math.random() - 0.5) * 160,
                        y: ty + (Math.random() - 0.5) * 100,
                        tx,
                        ty,
                        vx: 0,
                        vy: 0,
                        size: 1.7 + Math.random() * 0.9,
                        color: `rgb(${r}, ${g}, ${b})`
                    });
                }
            }
        }
    }

    let isFooterVisible = false;

    function animate() {
        if (!isFooterVisible) {
            rafId = null;
            return;
        }
        const rect = wrap.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < pointer.radius && dist > 0) {
                const force = (pointer.radius - dist) / pointer.radius;
                p.vx -= (dx / dist) * force * 7;
                p.vy -= (dy / dist) * force * 7;
            }

            p.vx += (p.tx - p.x) * 0.095;
            p.vy += (p.ty - p.y) * 0.095;
            p.vx *= 0.82;
            p.vy *= 0.82;
            p.x += p.vx;
            p.y += p.vy;

            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        }

        rafId = requestAnimationFrame(animate);
    }

    if ("IntersectionObserver" in window) {
        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isFooterVisible = entry.isIntersecting;
                if (isFooterVisible && !rafId) {
                    rafId = requestAnimationFrame(animate);
                }
            });
        }, { rootMargin: "120px 0px" });
        footerObs.observe(wrap);
    } else {
        isFooterVisible = true;
    }

    canvas.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
    });

    canvas.addEventListener("pointerleave", () => {
        pointer.x = -9999;
        pointer.y = -9999;
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildParticles, 180);
    });

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            buildParticles();
            if (!rafId) animate();
        });
    } else {
        buildParticles();
        animate();
    }
})();


/* =========================================================
   PROJECT BENTO CARDS PARALLAX (EMERGING FROM BIG CARD)
========================================================= */

(function initProjectBentoParallax() {
    const section = document.getElementById("projects");
    if (!section) return;

    const leadCard = section.querySelector(".bento-span-7");
    const sideCard = section.querySelector(".bento-span-5");
    const featuredRow = section.querySelector(".bento-featured-row");
    const microCards = Array.from(section.querySelectorAll(".bento-span-4"));
    const mediaBoxes = Array.from(section.querySelectorAll(".bento-video"));

    function updateParallax() {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;

        // 0 when entering bottom, 1 when centered/scrolled into view
        const enter = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.65)));
        const eased = 1 - Math.pow(1 - enter, 3);
        const offset = 1 - eased;

        // Lead big card subtly settles from zoomed-in hero state
        if (leadCard) {
            leadCard.style.setProperty("--bento-lead-y", `${(offset * 18).toFixed(1)}px`);
            leadCard.style.setProperty("--bento-lead-scale", (1 + offset * 0.045).toFixed(4));
        }

        // Side card glides out from the big card on the left
        if (sideCard) {
            sideCard.style.setProperty("--bento-px", `${(-offset * 42).toFixed(1)}px`);
            sideCard.style.setProperty("--bento-py", `${(offset * 24).toFixed(1)}px`);
            sideCard.style.setProperty("--bento-scale", (0.9 + eased * 0.1).toFixed(4));
        }

        // Featured Listapp card glides up smoothly
        if (featuredRow) {
            featuredRow.style.setProperty("--bento-py", `${(offset * 34).toFixed(1)}px`);
            featuredRow.style.setProperty("--bento-scale", (0.92 + eased * 0.08).toFixed(4));
        }

        // Bottom 3 micro cards unfold upward & outward from the big card
        microCards.forEach((card, idx) => {
            const xDir = idx === 0 ? 28 : idx === 1 ? 0 : -28;
            const yOffset = 34;
            card.style.setProperty("--bento-px", `${(offset * xDir).toFixed(1)}px`);
            card.style.setProperty("--bento-py", `${(-offset * yOffset).toFixed(1)}px`);
            card.style.setProperty("--bento-scale", (0.9 + eased * 0.1).toFixed(4));
        });

        // Layered inner video parallax while scrolling through section
        const midProgress = Math.max(-1, Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh));
        mediaBoxes.forEach((vid, idx) => {
            const depth = idx === 0 ? -16 : -22;
            vid.style.setProperty("--bento-media-y", `${(midProgress * depth).toFixed(1)}px`);
        });
    }

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    updateParallax();
})();


/* =========================================================
   VELUM FOOTER REVEAL ON SCROLL
========================================================= */

(function initVelumFooterReveal() {
    const footer = document.getElementById("footerReveal");
    if (!footer) return;

    function updateReveal() {
        const rect = footer.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / Math.min(rect.height, vh * 0.75)));
        const eased = 1 - Math.pow(1 - progress, 3);
        footer.style.setProperty("--velum-reveal-y", `${((1 - eased) * 44).toFixed(1)}px`);
        footer.style.setProperty("--velum-reveal-op", (0.35 + eased * 0.65).toFixed(3));
    }

    window.addEventListener("scroll", updateReveal, { passive: true });
    window.addEventListener("resize", updateReveal, { passive: true });
    updateReveal();
})();


/* =========================================================
   GSAPVAULT LAPTOP SCREEN SCROLL CONTROLLER (#powerbi)
========================================================= */

(function initLaptopScreenScroll() {
    const stage = document.getElementById("laptopScrollStage");
    const lid = document.getElementById("laptopLid");
    const track = document.getElementById("laptopScreenTrack");
    const pills = Array.from(document.querySelectorAll("#laptopScreenPills .laptop-pill"));
    if (!stage || !lid || !track) return;

    const totalSlides = track.querySelectorAll(".laptop-screen-slide").length;
    let manualSlide = null;

    function setSlide(idx) {
        const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
        track.style.setProperty("--screen-scroll-y", `${-clamped * 100}%`);
        pills.forEach((p, i) => p.classList.toggle("is-active", i === clamped));
    }

    function updateOnScroll() {
        const rect = stage.getBoundingClientRect();
        const vh = window.innerHeight || 800;

        // Lid opens from -36deg to 0deg as stage enters viewport
        const openProgress = Math.max(0, Math.min(1, (vh * 0.9 - rect.top) / (vh * 0.45)));
        const easedOpen = 1 - Math.pow(1 - openProgress, 3);
        const tilt = -36 * (1 - easedOpen);
        const scale = 0.93 + 0.07 * easedOpen;

        lid.style.setProperty("--lid-tilt", `${tilt.toFixed(2)}deg`);
        lid.style.setProperty("--lid-scale", scale.toFixed(4));

        // Screen slides advance smoothly as you scroll through the stage
        if (manualSlide === null) {
            const scrollProgress = Math.max(0, Math.min(0.999, (vh * 0.65 - rect.top) / (rect.height + vh * 0.2)));
            const activeIdx = Math.floor(scrollProgress * totalSlides);
            setSlide(activeIdx);
        }
    }

    pills.forEach((pill) => {
        pill.addEventListener("click", () => {
            manualSlide = Number(pill.dataset.lslide);
            setSlide(manualSlide);
            // Resume scroll-linked switching after 5 seconds
            setTimeout(() => {
                manualSlide = null;
            }, 5000);
        });
    });

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    updateOnScroll();
})();


/* =========================================================
   SMART VIDEO & PARTICLE VIEWPORT PAUSER (ZERO OFF-SCREEN LAG)
========================================================= */

(function initViewportPerformanceManager() {
    const videos = Array.from(document.querySelectorAll("video"));
    if ("IntersectionObserver" in window && videos.length) {
        const vidObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const vid = entry.target;
                    if (entry.isIntersecting) {
                        if (vid.paused) {
                            const p = vid.play();
                            if (p && typeof p.catch === "function") p.catch(() => {});
                        }
                    } else {
                        if (!vid.paused) vid.pause();
                    }
                });
            },
            { rootMargin: "150px 0px" }
        );
        videos.forEach((v) => {
            v.preload = "none";
            vidObserver.observe(v);
        });
    }
})();
