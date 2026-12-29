/* =========================================================
   LUXURY CARD TRANSFORMATION — SKILLS SECTION
   Technology: GSAP + ScrollTrigger + React 18 + CSS 3D
========================================================= */

(function mountLuxurySkills() {
    const rootEl = document.getElementById("luxurySkillsReactRoot");
    if (!rootEl || typeof React === "undefined" || typeof ReactDOM === "undefined") return;

    const e = React.createElement;
    const { useEffect, useRef, useState } = React;

    const SKILL_CARDS = [
        {
            id: "python",
            num: "01",
            title: "Python & Data Analysis",
            sub: "Cleaning, EDA & statistical modeling",
            video: "assets/skills/videos/python.mp4",
            poster: "assets/skills/python-viz.jpg",
            tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
            spread: { x: -410, y: -155, z: -40, rotZ: -9, rotY: 14 }
        },
        {
            id: "sql",
            num: "02",
            title: "SQL & Databases",
            sub: "Relational queries, CTEs & window functions",
            video: "assets/skills/videos/sql.mp4",
            poster: "assets/skills/sql-viz.jpg",
            tags: ["SQL", "MySQL", "Joins", "CTEs", "Window Functions"],
            spread: { x: 410, y: -155, z: -40, rotZ: 9, rotY: -14 }
        },
        {
            id: "powerbi",
            num: "03",
            title: "Power BI & Excel",
            sub: "Executive KPIs, DAX & pivot reporting",
            video: "assets/skills/videos/powerbi.mp4",
            poster: "assets/dashboards/HR/02 OVERVIEW.png",
            tags: ["Power BI", "DAX", "Excel", "Pivot Tables", "KPIs"],
            spread: { x: -450, y: 120, z: 20, rotZ: -6, rotY: 10 }
        },
        {
            id: "datascience",
            num: "04",
            title: "Data Science & GenAI",
            sub: "Machine Learning, Deep Learning & LLMs",
            video: "assets/skills/videos/hud_anim.mp4",
            poster: "assets/skills/python-viz.jpg",
            tags: ["Machine Learning", "Deep Learning", "GenAI", "LLMs"],
            spread: { x: 450, y: 120, z: 20, rotZ: 6, rotY: -10 }
        },
        {
            id: "dataeng",
            num: "05",
            title: "Data Engineering & Cloud",
            sub: "Pipelines, containers & cloud orchestration",
            video: "assets/skills/videos/cloud_anim.mp4",
            poster: "assets/skills/sql-viz.jpg",
            tags: ["Git", "GitHub", "Docker", "AWS", "Airflow", "EC2", "Kubernetes"],
            spread: { x: -225, y: 270, z: 50, rotZ: -4, rotY: 6 }
        },
        {
            id: "vibecoding",
            num: "06",
            title: "Vibe Coding & Apps",
            sub: "AI-assisted prototyping & Streamlit apps",
            video: "assets/skills/videos/code_anim.mp4",
            poster: "assets/skills/python-viz.jpg",
            tags: ["Vibe Coding", "AI Agents", "Streamlit", "REST API"],
            spread: { x: 225, y: 270, z: 50, rotZ: 4, rotY: -6 }
        }
    ];

    function LuxurySkillsShowcase() {
        const stageRef = useRef(null);
        const centerCardRef = useRef(null);
        const childRefs = useRef([]);
        const [activeId, setActiveId] = useState(null);
        const [spreadMode, setSpreadMode] = useState(false);

        useEffect(() => {
            if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
            gsap.registerPlugin(ScrollTrigger);

            const ctx = gsap.context(() => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: stageRef.current,
                        start: "top 78%",
                        end: "bottom 75%",
                        scrub: 1.1
                    }
                });

                // Step 1 & 2: Oversized white center card scales down smoothly
                tl.fromTo(
                    centerCardRef.current,
                    { scale: 1.16, y: 20, boxShadow: "0 40px 100px rgba(15, 23, 42, 0.16)" },
                    { scale: 0.86, y: -30, boxShadow: "0 20px 50px rgba(15, 23, 42, 0.08)", duration: 1, ease: "power2.out" },
                    0
                );

                // Step 3, 4 & 5: 6 smaller cards emerge from behind center card with rotations & 3D depths
                childRefs.current.forEach((cardEl, idx) => {
                    if (!cardEl) return;
                    const cfg = SKILL_CARDS[idx].spread;
                    tl.fromTo(
                        cardEl,
                        {
                            x: 0,
                            y: 0,
                            z: -180,
                            scale: 0.52,
                            rotateZ: 0,
                            rotateY: 0,
                            opacity: 0
                        },
                        {
                            x: cfg.x,
                            y: cfg.y,
                            z: cfg.z,
                            scale: 1,
                            rotateZ: cfg.rotZ,
                            rotateY: cfg.rotY,
                            opacity: 1,
                            duration: 1,
                            ease: "power3.out"
                        },
                        0.08 + idx * 0.04
                    );
                });
            }, stageRef);

            return () => ctx.revert();
        }, []);

        return e(
            "div",
            { className: "luxury-skills-shell" },
            e(
                "div",
                { className: "luxury-skills-head" },
                e(
                    "div",
                    null,
                    e("p", { className: "nixtio-eyebrow" }, "Interactive 3D Toolkit"),
                    e("h2", { className: "nixtio-title" }, "My Skills")
                ),
                e(
                    "button",
                    {
                        type: "button",
                        className: "luxury-toggle-btn",
                        onClick: () => setSpreadMode((v) => !v)
                    },
                    spreadMode ? "3D Scroll Stage" : "View Clean Grid"
                )
            ),
            spreadMode
                ? e(
                      "div",
                      { className: "luxury-clean-grid" },
                      SKILL_CARDS.map((card) =>
                          e(
                              "article",
                              { key: card.id, className: "luxury-card luxury-grid-card" },
                              e(
                                  "div",
                                  { className: "luxury-card-media" },
                                  e("video", {
                                      autoPlay: true,
                                      muted: true,
                                      loop: true,
                                      playsInline: true,
                                      preload: "metadata",
                                      poster: card.poster,
                                      src: card.video
                                  }),
                                  e("span", { className: "luxury-card-num" }, card.num)
                              ),
                              e(
                                  "div",
                                  { className: "luxury-card-body" },
                                  e("h3", null, card.title),
                                  e("p", null, card.sub),
                                  e(
                                      "div",
                                      { className: "luxury-card-tags" },
                                      card.tags.map((t) => e("span", { key: t }, t))
                                  )
                              )
                          )
                      )
                  )
                : e(
                      "div",
                      { className: "luxury-stage", ref: stageRef },
                      // OVERSIZED WHITE CENTER CARD
                      e(
                          "div",
                          { className: "luxury-center-card", ref: centerCardRef },
                          e("span", { className: "luxury-center-badge" }, "CORE COMPETENCIES"),
                          e("h3", null, "Data Analytics, Science & Engineering"),
                          e(
                              "p",
                              null,
                              "Scroll to unfold my 6 specialized skill pillars — from Python & SQL to Power BI, GenAI, Cloud Pipelines & Vibe Coding."
                          ),
                          e(
                              "div",
                              { className: "luxury-center-metrics" },
                              e("div", null, e("strong", null, "06"), e("span", null, "Pillars")),
                              e("div", null, e("strong", null, "25+"), e("span", null, "Tools")),
                              e("div", null, e("strong", null, "3D"), e("span", null, "Scroll FX"))
                          )
                      ),
                      // 6 EMERGING LUXURY CARDS
                      SKILL_CARDS.map((card, idx) =>
                          e(
                              "article",
                              {
                                  key: card.id,
                                  ref: (el) => {
                                      childRefs.current[idx] = el;
                                  },
                                  className: "luxury-card" + (activeId === card.id ? " is-focused" : ""),
                                  onClick: () => setActiveId((prev) => (prev === card.id ? null : card.id))
                              },
                              e(
                                  "div",
                                  { className: "luxury-card-media" },
                                  e("video", {
                                      autoPlay: true,
                                      muted: true,
                                      loop: true,
                                      playsInline: true,
                                      preload: "metadata",
                                      poster: card.poster,
                                      src: card.video
                                  }),
                                  e("span", { className: "luxury-card-num" }, card.num)
                              ),
                              e(
                                  "div",
                                  { className: "luxury-card-body" },
                                  e("h3", null, card.title),
                                  e("p", null, card.sub),
                                  e(
                                      "div",
                                      { className: "luxury-card-tags" },
                                      card.tags.map((t) => e("span", { key: t }, t))
                                  )
                              )
                          )
                      )
                  )
        );
    }

    ReactDOM.createRoot(rootEl).render(e(LuxurySkillsShowcase));
})();
