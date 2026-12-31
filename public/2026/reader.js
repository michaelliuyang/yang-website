const gallery = JSON.parse(document.getElementById("gallery").textContent);
const english = document.documentElement.lang === "en";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const toc = $("#toc"),
  view = $("#viewer"),
  port = $("#viewport"),
  pic = $("#viewport img");
function openDlg(el) {
  el.showModal();
  document.body.classList.add("lock");
}
$$("dialog").forEach((d) => {
  d.onclose = () => document.body.classList.remove("lock");
  d.querySelector(".close").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d && e.clientX < d.getBoundingClientRect().left) d.close();
  };
});
$("#menu").onclick = () => openDlg(toc);
$$("#toc a").forEach((a) => (a.onclick = () => toc.close()));
$("#theme").onclick = (e) =>
  e.currentTarget.setAttribute(
    "aria-pressed",
    document.documentElement.classList.toggle("night"),
  );
const sections = $$("section h2");
function update() {
  let h = $("#cover").offsetHeight,
    s = scrollY > h - 60;
  $("#top").classList.toggle("solid", s);
  let active = sections
    .filter((a) => a.getBoundingClientRect().top < innerHeight * 0.42)
    .at(-1);
  let label =
    s && active
      ? active.textContent
      : english
        ? "Year in review · 2026"
        : "年度手记 · 2026";
  if ($("#now").textContent !== label) $("#now").textContent = label;
  $("#bar").style.transform =
    "scaleX(" +
    Math.max(
      0,
      Math.min(
        1,
        (scrollY - h) /
          (document.documentElement.scrollHeight - innerHeight - h),
      ),
    ) +
    ")";
}
addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
addEventListener("load", update);
update();
let pos = 0,
  group = [];
function show(i) {
  pos = (i + group.length) % group.length;
  let [src, alt] = group[pos];
  pic.src = src.startsWith("https:") ? src : $(src).src;
  pic.alt = alt;
  $("#viewer header span").textContent = alt;
  $("#viewer .mini").textContent =
    (group.length > 1 ? pos + 1 + " / " + group.length + "　" : "") +
    (english ? "Tap to zoom" : "点击图片放大");
  $("#next").hidden = $("#prev").hidden = group.length < 2;
  port.classList.remove("big");
  port.scrollTo(0, 0);
}
$$("[data-g]").forEach(
  (a) =>
    (a.onclick = () => {
      group = gallery[a.dataset.g];
      openDlg(view);
      show(Number(a.dataset.index || 0));
    }),
);
$("#prev").onclick = () => show(pos - 1);
$("#next").onclick = () => show(pos + 1);
view.onkeydown = (e) => {
  if (e.key === "ArrowRight") show(pos + 1);
  if (e.key === "ArrowLeft") show(pos - 1);
};
pic.onclick = (e) => {
  let x = e.offsetX / pic.offsetWidth,
    y = e.offsetY / pic.offsetHeight,
    zoom = port.classList.toggle("big");
  port.scrollTo(
    x * pic.offsetWidth - port.clientWidth / 2,
    y * pic.offsetHeight - port.clientHeight / 2,
  );
  $("#viewer .mini").textContent = zoom
    ? english
      ? "Tap to reset"
      : "再次点击还原"
    : (group.length > 1 ? pos + 1 + " / " + group.length + "　" : "") +
      (english ? "Tap to zoom" : "点击图片放大");
};
$(".roomcontrol").onclick = (e) => {
  let dark = $(".scene").classList.toggle("darkroom");
  e.currentTarget.setAttribute("aria-pressed", !dark);
  $(".roomcontrol b").textContent = dark
    ? english
      ? "Lights on"
      : "模拟开灯"
    : english
      ? "Lights off"
      : "模拟关灯";
};
const path = $("#line"),
  L = path.getTotalLength(),
  who = $("#pet"),
  lit = $("#shine");
let id;
function run() {
  cancelAnimationFrame(id);
  let t = performance.now();
  path.style.strokeDasharray = L;
  function tick(now) {
    let f = Math.min(1, (now - t) / 4250),
      pt = path.getPointAtLength(L * f);
    path.style.strokeDashoffset = L * (1 - f);
    who.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ")");
    lit.style.opacity = Math.max(0, (f - 0.94) / 0.06);
    if (f < 1) id = requestAnimationFrame(tick);
  }
  tick(t);
}
$("#again").onclick = run;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(
    (es) => {
      if (es[0].isIntersecting) {
        io.disconnect();
        run();
      }
    },
    { threshold: 0.4 },
  );
  io.observe($("#screen"));
}
const logo = $(".brand img"),
  favicon = document.createElement("link");
favicon.rel = "icon";
favicon.href = logo.src;
document.head.appendChild(favicon);
function onSwipe(el, change) {
  let start;
  el.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  el.addEventListener(
    "touchend",
    (e) => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
        change(dx < 0 ? 1 : -1);
      start = null;
    },
    { passive: true },
  );
}
onSwipe(port, (step) => {
  if (group.length > 1 && !port.classList.contains("big")) show(pos + step);
});
