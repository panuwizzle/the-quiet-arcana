(() => {
  const status = document.getElementById('offline-status');
  const pending = 'กำลังเตรียมรูปไพ่ครบ 78 ใบสำหรับใช้ออฟไลน์…';
  const failed = 'ยังไม่พร้อมใช้ออฟไลน์ กรุณาเชื่อมต่ออินเทอร์เน็ตแล้วโหลดหน้าใหม่';
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    status.textContent = 'โหมดออฟไลน์ต้องเปิดผ่าน HTTPS หรือ localhost ในเบราว์เซอร์ที่รองรับ';
    return;
  }
  status.textContent = pending;
  async function checkReady() {
    const worker = navigator.serviceWorker.controller;
    if (!worker) return;
    const channel = new MessageChannel();
    const timeout = setTimeout(() => { status.textContent = failed; channel.port1.close(); }, 15000);
    channel.port1.onmessage = ({data}) => {
      clearTimeout(timeout);
      status.textContent = data.ready ? 'พร้อมใช้ออฟไลน์' : failed;
      channel.port1.close();
    };
    worker.postMessage({type: 'CHECK_OFFLINE'}, [channel.port2]);
  }
  navigator.serviceWorker.addEventListener('controllerchange', checkReady);
  navigator.serviceWorker.register('./sw.js').then(registration => {
    checkReady();
    function watch(worker) {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'redundant') checkReady().then(() => {
          if (!navigator.serviceWorker.controller) status.textContent = failed;
        });
      });
    }
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
  }).catch(() => { status.textContent = failed; });
  window.addEventListener('pageshow', checkReady);
})();
