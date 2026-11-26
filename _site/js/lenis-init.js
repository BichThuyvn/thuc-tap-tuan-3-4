const lenis = new Lenis({
  duration: 1.2, // Tốc độ trôi mượt (số càng lớn trôi càng lâu và êm)
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Hiệu ứng quán tính tự nhiên
  smoothWheel: true, // Mượt mà khi lăn chuột
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);
