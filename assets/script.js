const roles = [
  "IT Analyst",
  "IT Infrastructure Engineer",
  "System Administrator",
  "IT Solution Provider",
  "Network Troubleshooter",
];
let roleIndex = 0,
  charIndex = 0,
  del = false;
const typed = document.getElementById("typedText");
function type() {
  const word = roles[roleIndex];
  typed.textContent = del
    ? word.slice(0, --charIndex)
    : word.slice(0, ++charIndex);
  if (!del && charIndex === word.length) {
    del = true;
    setTimeout(type, 1200);
    return;
  }
  if (del && charIndex === 0) {
    del = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(type, del ? 45 : 80);
}
type();
document.getElementById("year").textContent = new Date().getFullYear();
const btn = document.getElementById("menuBtn"),
  nav = document.getElementById("navMenu");
btn.addEventListener("click", () => nav.classList.toggle("show"));
document
  .querySelectorAll("nav a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("show")),
  );
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("active");
        if (e.target.id === "about") countUp();
      }
    });
  },
  { threshold: 0.18 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
let counted = false;
function countUp() {
  if (counted) return;
  counted = true;
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const int = setInterval(() => {
      n += step;
      if (n >= target) {
        n = target;
        clearInterval(int);
      }
      el.textContent = n + (target === 99 ? "%" : "+");
    }, 35);
  });
}
const canvas = document.getElementById("networkCanvas"),
  ctx = canvas.getContext("2d");
let pts = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  pts = Array.from(
    { length: Math.min(90, Math.floor(innerWidth / 16)) },
    () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }),
  );
}
resize();
addEventListener("resize", resize);
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pts.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(113,246,255,.55)";
    ctx.fill();
  });
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x,
        dy = pts[i].y - pts[j].y,
        d = Math.hypot(dx, dy);
      if (d < 130) {
        ctx.strokeStyle = `rgba(101,184,255,${(130 - d) / 750})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(draw);
}
draw();
