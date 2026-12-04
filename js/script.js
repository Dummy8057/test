const EXT = "jpeg";
const D = "descripcion";
const A = "desdfdfsdcripcion";

const CATEGORIAS = [
  { nombre: "Portafolio", carpeta: "portafolio", items: [
    ["Trabajo 1", A], ["Trabajo 2", D], ["Trabajo 3", D],
    ["Trabajo 4", D], ["Trabajo 5", D], ["Trabajo 6", D] ] },
  { nombre: "Pasteles de línea", carpeta: "pasteles-de-linea", items: [
    ["Pastel 1", D], ["Pastel 2", D], ["Pastel 3", D],
    ["Pastel 4", D], ["Pastel 5", D], ["Pastel  6", D] ] },
  { nombre: "Pasteles personalizados", carpeta: "pasteles-personalizados", items: [
    ["Personalizado 1", D], ["Personalizado 2", D], ["Personalizado 3", D],
    ["Personalizado 4", D], ["Personalizado 5", D], ["Personalizado 6", D] ] },
  { nombre: "Pasteles petit", carpeta: "pasteles-petit", items: [
    ["Petit 1", D], ["Petit 2", D], ["Petit 3", D],
    ["Petit 4", D], ["Petit 5", D], ["Petit 6", D] ] },
  { nombre: "Galletería", carpeta: "galleteria", items: [
    ["Galleta 1", D], ["Galleta 2", D], ["Galleta 3", D],
    ["Galleta 4", D], ["Galleta 5", D], ["Galleta 6", D] ] },
  { nombre: "Otros", carpeta: "otros", items: [
    ["Producto 1", D], ["Producto 2", D], ["Producto 3", D],
    ["Producto 4", D], ["Producto 5", D], ["Producto 6", D] ] },
];

const tabs = document.getElementById("tabs");
const gallery = document.getElementById("gallery");

function mostrar(idx) {
  const cat = CATEGORIAS[idx];
  tabs.querySelectorAll(".tab").forEach((b, i) => b.setAttribute("aria-selected", i === idx));
  gallery.innerHTML = cat.items.map(([nombre, desc, foto], i) => `
    <article class="card" tabindex="0" style="--i:${i}">
      <div class="photo">
        <img src="img/${cat.carpeta}/${foto || (i + 1) + "." + EXT}" alt="${nombre}" loading="lazy">
        <div class="desc"><p>${desc}</p></div>
      </div>
      <h3>${nombre}</h3>
    </article>`).join("");
}

tabs.innerHTML = CATEGORIAS.map((c, i) => `
  <button class="tab" role="tab" aria-selected="false" data-i="${i}">
    <img src="img/${c.carpeta}/portada.${EXT}" alt="">
    <span>${c.nombre}</span>
  </button>`).join("");
tabs.addEventListener("click", e => {
  const b = e.target.closest(".tab");
  if (b) mostrar(+b.dataset.i);
});
mostrar(0);

history.scrollRestoration = "manual";
const arriba = () => window.scrollTo({ top: 0, behavior: "instant" });
arriba();

const root = document.documentElement;
const bar = document.getElementById("topbar");

root.classList.add("intro");
setTimeout(() => { arriba(); root.classList.remove("intro"); }, 2800);

function alScroll() {
  if (root.classList.contains("intro")) return;
  if (window.scrollY > 8) {
    bar.classList.add("is-collapsed");
    window.removeEventListener("scroll", alScroll); // no se revierte
  }
}
window.addEventListener("scroll", alScroll, { passive: true });
document.getElementById("scrollHint").addEventListener("click", () =>
  window.scrollTo({ top: 140, behavior: "smooth" }));