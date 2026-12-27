// Opens certificates in a viewer. Ones with class "source" link to the issuer instead.
// Without JavaScript the links still open the image.
(() => {
  const $ = (id) => document.getElementById(id);
  const viewer = $("viewer");
  const certs = [...document.querySelectorAll("a.cert:not(.source)")];
  let at = 0;

  function show(i) {
    at = (i + certs.length) % certs.length;
    const c = certs[at];
    const title = c.querySelector("b").textContent;
    $("v-title").textContent = title;
    $("v-by").textContent = c.querySelector("span").textContent;
    $("v-img").src = c.href;
    $("v-img").alt = "Certificate: " + title;
    $("v-pdf").hidden = !c.dataset.pdf;
    if (c.dataset.pdf) $("v-pdf").href = c.dataset.pdf;
    history.replaceState(null, "", "#" + c.id);
    if (!viewer.open) viewer.showModal();
  }

  certs.forEach((c, i) => c.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(i);
  }));
  $("v-close").onclick = () => viewer.close();
  $("v-prev").onclick = () => show(at - 1);
  $("v-next").onclick = () => show(at + 1);
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  viewer.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));

  // Links from the home page point straight at one certificate.
  function fromHash() {
    const i = certs.findIndex((c) => "#" + c.id === location.hash);
    if (i >= 0) show(i);
  }
  addEventListener("hashchange", fromHash);
  fromHash();
})();
