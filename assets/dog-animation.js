/* 臘腸狗動畫控制器：呼吸 + 眨眼 + 搖尾巴
   眼皮與尾巴為獨立覆蓋圖層，不需要額外影格檔。 */
(() => {
  const scene = document.getElementById('petScene');
  const dog = document.getElementById('dogSprite');
  if (!scene || !dog) return;

  const asset = name => `./assets/${name}`;
  const preload = src => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });

  let ready = false;
  let idleTimer = 0;
  let actionTimer = 0;

  async function init() {
    const [roomOK, dogOK] = await Promise.all([
      preload(asset('room-bg.jpg')),
      preload(asset('dog-base.png'))
    ]);
    if (!dogOK) {
      scene.classList.add('assets-pending');
      return;
    }
    if (roomOK) scene.style.backgroundImage = `url("${asset('room-bg.jpg')}")`;
    dog.src = asset('dog-base.png');
    scene.classList.add('is-separated');
    ready = true;
    scheduleIdle();
  }

  function blink() {
    if (!ready) return false;
    scene.classList.remove('is-blinking');
    void scene.offsetWidth;
    scene.classList.add('is-blinking');
    clearTimeout(actionTimer);
    actionTimer = setTimeout(() => scene.classList.remove('is-blinking'), 190);
    return true;
  }

  function wag(duration = 1400) {
    if (!ready) return false;
    scene.classList.add('is-wagging');
    clearTimeout(actionTimer);
    actionTimer = setTimeout(() => {
      scene.classList.remove('is-wagging');
      scheduleIdle();
    }, duration);
    return true;
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    if (!ready) return;
    idleTimer = setTimeout(() => {
      if (Math.random() < .62) blink();
      else wag(1100);
      scheduleIdle();
    }, 2600 + Math.random() * 3200);
  }

  dog.addEventListener('click', () => wag(1800));
  window.dachshundAnimation = {
    blink,
    wag: () => wag(1800),
    walk: () => wag(1800),
    status: () => ({ ready, breathing: ready, blink: ready, wag: ready, walk: false })
  };

  init();
})();
