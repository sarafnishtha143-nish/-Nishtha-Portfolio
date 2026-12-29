/* =========================================================
   REACT 18 INTERACTIVE DATA VISUALIZATION WIDGET
========================================================= */

(function mountReactAnalytics() {
    const rootEl = document.getElementById("reactAnalyticsRoot");
    if (!rootEl || typeof React === "undefined" || typeof ReactDOM === "undefined") return;

    const e = React.createElement;
    const { useState } = React;

    const DATASETS = {
        hr: {
            label: "HR Workforce",
            badge: "20,450 Employees",
            kpis: [
                { title: "Retention Rate", value: "84.2%", delta: "+3.1%" },
                { title: "Avg Performance", value: "4.1 / 5", delta: "+0.4" },
                { title: "Active Depts", value: "6", delta: "100% Tracked" }
            ],
            series: [
                { label: "Engineering", value: 88, count: "5,420" },
                { label: "Sales", value: 76, count: "4,110" },
                { label: "Operations", value: 82, count: "3,890" },
                { label: "HR & Finance", value: 91, count: "2,640" },
                { label: "Product", value: 85, count: "2,390" },
                { label: "Support", value: 79, count: "2,000" }
            ]
        },
        ecommerce: {
            label: "E-Commerce Sales",
            badge: "MySQL + Pandas",
            kpis: [
                { title: "Fulfillment Rate", value: "96.4%", delta: "+2.8%" },
                { title: "Repeat Buyers", value: "41.8%", delta: "+5.4%" },
                { title: "SQL Queries", value: "25+", delta: "Optimized" }
            ],
            series: [
                { label: "Electronics", value: 92, count: "₹48.2L" },
                { label: "Fashion", value: 84, count: "₹36.7L" },
                { label: "Home & Living", value: 71, count: "₹24.1L" },
                { label: "Beauty", value: 77, count: "₹27.8L" },
                { label: "Accessories", value: 65, count: "₹18.5L" },
                { label: "Sports", value: 69, count: "₹20.4L" }
            ]
        },
        workie: {
            label: "Workie Competitor BI",
            badge: "Streamlit + Power BI",
            kpis: [
                { title: "Competitors", value: "18+", delta: "Benchmarked" },
                { title: "Price Edge", value: "+14%", delta: "Value Leader" },
                { title: "Amenity Score", value: "94 / 100", delta: "Top Rank" }
            ],
            series: [
                { label: "Desk Pricing", value: 89, count: "89 pts" },
                { label: "Amenities", value: 94, count: "94 pts" },
                { label: "Locations", value: 86, count: "86 pts" },
                { label: "Flexibility", value: 91, count: "91 pts" },
                { label: "Community", value: 88, count: "88 pts" },
                { label: "Tech Infra", value: 92, count: "92 pts" }
            ]
        }
    };

    function ReactAnalyticsDashboard() {
        const [activeKey, setActiveKey] = useState("hr");
        const [hoveredIdx, setHoveredIdx] = useState(null);
        const current = DATASETS[activeKey];

        return e(
            "div",
            { className: "react-viz-card" },
            e(
                "div",
                { className: "react-viz-top" },
                e(
                    "div",
                    null,
                    e("span", { className: "react-viz-pill" }, "⚡ Live React Interactive Chart • " + current.badge),
                    e("h3", { className: "react-viz-heading" }, current.label + " Metrics Explorer")
                ),
                e(
                    "div",
                    { className: "react-viz-tabs", role: "tablist" },
                    Object.keys(DATASETS).map((key) =>
                        e(
                            "button",
                            {
                                key,
                                type: "button",
                                className: "react-viz-tab" + (activeKey === key ? " is-active" : ""),
                                onClick: () => {
                                    setActiveKey(key);
                                    setHoveredIdx(null);
                                }
                            },
                            DATASETS[key].label
                        )
                    )
                )
            ),
            e(
                "div",
                { className: "react-viz-kpis" },
                current.kpis.map((kpi, idx) =>
                    e(
                        "div",
                        { key: idx, className: "react-viz-kpi" },
                        e("span", { className: "react-kpi-label" }, kpi.title),
                        e(
                            "div",
                            { className: "react-kpi-val-row" },
                            e("strong", null, kpi.value),
                            e("span", { className: "react-kpi-delta" }, kpi.delta)
                        )
                    )
                )
            ),
            e(
                "div",
                { className: "react-viz-chart" },
                current.series.map((item, idx) =>
                    e(
                        "div",
                        {
                            key: item.label,
                            className: "react-bar-col" + (hoveredIdx === idx ? " is-hovered" : ""),
                            onMouseEnter: () => setHoveredIdx(idx),
                            onMouseLeave: () => setHoveredIdx(null)
                        },
                        e("span", { className: "react-bar-tooltip" }, item.count),
                        e(
                            "div",
                            { className: "react-bar-track" },
                            e("div", {
                                className: "react-bar-fill",
                                style: { height: item.value + "%" }
                            })
                        ),
                        e("span", { className: "react-bar-label" }, item.label)
                    )
                )
            )
        );
    }

    ReactDOM.createRoot(rootEl).render(e(ReactAnalyticsDashboard));
})();
