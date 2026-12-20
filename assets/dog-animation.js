/* 獨立臘腸狗動畫控制器：素材放在 ./assets/ */
(() => {
  const scene = document.getElementById('petScene');
  const dog = document.getElementById('dogSprite');
  if (!scene || !dog) return;
  const asset = name => `./assets/${name}`;
  const preload = src => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  const frames = {
    blink: ['blink-1.png', 'blink-2.png', 'dog-base.png'],
    tail: ['tail-1.png', 'tail-2.png', 'tail-3.png', 'dog-base.png'],
    walk: ['walk-1.png', 'walk-2.png', 'walk-3.png', 'walk-4.png']
  };
  let ready = false, busy = false, timer = null;
  async function init() {
    const [room, base] = await Promise.all([
      preload(asset('room-bg.jpg')), preload(asset('dog-base.png'))
    ]);
    if (!room || !base) { scene.classList.add('assets-pending'); return; }
    scene.style.backgroundImage = `url("${asset('room-bg.jpg')}")`;
    dog.src = asset('dog-base.png');
    scene.classList.add('is-separated');
    ready = true;
    scheduleIdle();
  }
  function play(name, interval = 150) {
    if (!ready || busy) return;
    busy = true; clearTimeout(timer);
    let i = 0;
    const step = () => {
      dog.src = asset(frames[name][i++]);
      if (i < frames[name].length) timer = setTimeout(step, interval);
      else { busy = false; dog.src = asset('dog-base.png'); scheduleIdle(); }
    };
    step();
  }
  function scheduleIdle() {
    if (!ready || busy) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const action = Math.random() < 0.55 ? 'blink' : 'tail';
      play(action, action === 'blink' ? 130 : 180);
    }, 3000 + Math.random() * 3000);
  }
  dog.addEventListener('click', () => play('walk', 180));
  window.dachshundAnimation = {
    walk: () => play('walk', 180),
    blink: () => play('blink', 130),
    wag: () => play('tail', 180)
  };
  init();
})();
