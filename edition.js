// Switches between the Ischgl special edition (default) and the hotline look.
// The edition is the data-theme attribute on <html>, set before the first paint
// by the inline script in index.html; this file swaps the texts and the toggle.
{
    const root = document.documentElement;
    const captions = document.querySelectorAll('.button-container p[data-ischgl]');
    const ticker = document.querySelector('.ticker');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const colors = { hotline: '#0b0614', ischgl: '#2a1810' };

    captions.forEach((p) => { p.dataset.hotline = p.textContent.trim(); });

    const apply = (edition) => {
        root.dataset.theme = edition;
        captions.forEach((p) => { p.textContent = p.dataset[edition]; });
        ticker.dataset.idle = ticker.dataset[edition];
        if (!document.body.classList.contains('live')) {
            ticker.querySelector('span').textContent = ticker.dataset.idle;
        }
        themeColor.content = colors[edition];
    };

    apply(root.dataset.theme === 'hotline' ? 'hotline' : 'ischgl');

    document.querySelector('.edition-toggle').addEventListener('click', () => {
        const next = root.dataset.theme === 'ischgl' ? 'hotline' : 'ischgl';
        apply(next);
        try { localStorage.setItem('edition', next); } catch (e) { /* private mode: just don't remember */ }
    });
}
