// NEW stars on the page buttons (Home, News and User Guide pages).
// When a page is updated, change its date below (year-month-day). Its star then shows for two weeks.
(function () {
    const updated = {
        'home.html': '2027-01-01',
        'user_guide.html': '2026-12-31',
        'news.html': '2027-01-01',
        'parkrohn.html': '2026-12-31',
        'Multi_Funnel_Splitter.html': '2027-01-01',
        'funnel-simulator.html': '2027-01-01'
    };

    const style = document.createElement('style');
    style.textContent = `
        .nav-buttons a { position: relative; }
        .new-star { position: absolute; top: -19px; left: -15px; width: 40px; height: 38px; transform: rotate(-10deg); pointer-events: none; }
        .new-star path { fill: #FFD21F; stroke: #FFD21F; stroke-width: 5; stroke-linejoin: round; }
        .new-star text { fill: #4B0082; font: 800 11px system-ui, -apple-system, Helvetica, Arial, sans-serif; text-anchor: middle; }`;
    document.head.append(style);

    document.querySelectorAll('.nav-buttons a').forEach(button => {
        const date = updated[button.getAttribute('href').split('/').pop()];
        if (!date) return;
        const lastDay = new Date(date + 'T00:00:00');
        lastDay.setDate(lastDay.getDate() + 14);
        if (!(new Date() < lastDay)) return;
        button.insertAdjacentHTML('afterbegin', `<svg class="new-star" viewBox="0 0 48 46" role="img" aria-label="New:">
            <path d="M24 3l6.2 12.6 13.9 2-10 9.8 2.3 13.8L24 34.7l-12.4 6.5 2.3-13.8-10-9.8 13.9-2z"/>
            <text x="24" y="28.2">NEW</text></svg>`);
    });
})();
