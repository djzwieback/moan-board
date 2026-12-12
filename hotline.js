// Visual layer for the board: lights the sign ("ON AIR" / "PROST!"), highlights
// the playing button and runs its line in the ticker. Only listens to the sounds
// that script.js plays; it does not change what the buttons do. Texts are read
// when a sound starts, so they follow the edition chosen in edition.js.
{
    const air = document.body;
    const bar = document.querySelector('.ticker');
    const ticker = bar.querySelector('span');
    const idle = () => bar.dataset.idle || ticker.textContent;
    let playing = 0;

    const run = (text) => {
        ticker.textContent = text;
        ticker.style.animation = 'none';
        void ticker.offsetWidth; // restart the scroll from the right edge
        ticker.style.animation = '';
        ticker.style.animationDuration = Math.max(8, text.length * 0.16) + 's';
    };

    document.querySelectorAll('.nipple').forEach((button, index) => {
        const sound = typeof sounds !== 'undefined' && sounds[index];
        if (!sound) return;
        const caption = button.parentElement.querySelector('p');

        sound.addEventListener('playing', () => {
            if (button.classList.contains('on')) return;
            button.classList.add('on');
            playing++;
            air.classList.add('live');
            const line = caption.textContent.trim();
            run(`+++ ${line} +++ ${line} +++`);
        });

        const stop = () => {
            if (!button.classList.contains('on')) return;
            button.classList.remove('on');
            playing = Math.max(0, playing - 1);
            if (!playing) {
                air.classList.remove('live');
                run(idle());
            }
        };
        sound.addEventListener('ended', stop);
        sound.addEventListener('pause', stop);
    });
}
