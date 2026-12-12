// Switches between the Ischgl special edition (default) and the hotline look.
// The edition is the data-theme attribute on <html>, set before the first paint
// by the inline script in index.html; this file swaps the texts and the toggle.
{
    const root = document.documentElement;
    const captions = document.querySelectorAll('.button-container p[data-ischgl]');
    const ticker = document.querySelector('.ticker');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const toggle = document.querySelector('.edition-toggle');
    const colors = { hotline: '#0b0614', ischgl: '#1b2440' };

    captions.forEach((p) => { p.dataset.hotline = p.textContent.trim(); });

    const apply = (edition) => {
        root.dataset.theme = edition;
        captions.forEach((p) => { p.textContent = p.dataset[edition]; });
        ticker.dataset.idle = ticker.dataset[edition];
        if (!document.body.classList.contains('live')) {
            ticker.querySelector('span').textContent = ticker.dataset.idle;
        }
        themeColor.content = colors[edition];
        toggle.setAttribute('aria-checked', String(edition === 'ischgl'));
    };

    apply(root.dataset.theme === 'hotline' ? 'hotline' : 'ischgl');

    toggle.addEventListener('click', () => {
        const next = root.dataset.theme === 'ischgl' ? 'hotline' : 'ischgl';
        apply(next);
        try { localStorage.setItem('edition', next); } catch (e) { /* private mode: just don't remember */ }
    });
}
