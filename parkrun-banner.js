// Banner of parkruns that have used parkrohn (Home, News and User Guide pages).
// To add a parkrun, edit parkruns.txt. This file doesn't need changing.
(async function () {
    const showcase = document.querySelector('.showcase');
    const ticker = document.getElementById('ticker');
    const dotStrip = document.getElementById('dots');
    if (!showcase || !ticker || !dotStrip) return;

    let names = [];
    try {
        // 'no-cache' checks for a newer list each time, so additions show up straight away
        const response = await fetch('parkruns.txt', { cache: 'no-cache' });
        if (response.ok) {
            names = (await response.text())
                .split(/\r?\n/)
                .map(line => line.replace(/^\uFEFF/, '').trim())
                .filter(line => line && !line.startsWith('#'))
                .map(line => line.replace(/\s+parkrun$/i, ''));
        }
    } catch (error) {
        // The list can't be read when a page is opened straight from a folder
    }

    // No list: hide the banner rather than show an empty one
    if (names.length === 0) {
        showcase.style.visibility = 'hidden';
        return;
    }

    document.getElementById('count-label').textContent = names.length;

    // The News page also mentions how many parkruns have used it, further down the page
    const showCountInText = () => {
        const countInText = document.getElementById('parkrun-count');
        if (countInText) countInText.textContent = names.length;
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showCountInText);
    else showCountInText();

    const slides = names.map((name, i) => {
        const slide = document.createElement('div');
        slide.className = 'ticker-slide' + (i === 0 ? ' active' : '');
        const label = document.createElement('span');
        label.className = 'parkrun-name';
        label.textContent = `${name} parkrun`;
        slide.appendChild(label);
        ticker.appendChild(slide);
        return slide;
    });

    const dots = names.map((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dotStrip.appendChild(dot);
        return dot;
    });

    if (names.length === 1) return;

    let current = 0;
    setInterval(() => {
        const previous = current;
        current = (current + 1) % names.length;

        slides[previous].classList.remove('active');
        slides[previous].classList.add('leaving');
        dots[previous].classList.remove('active');
        setTimeout(() => slides[previous].classList.remove('leaving'), 500);

        slides[current].classList.add('active');
        dots[current].classList.add('active');
    }, 2800);
})();
