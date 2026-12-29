{
  // El reloj de la portada muestra la hora del visitante, como una pantalla de bloqueo.
  const hora = document.getElementById("hora"), fecha = document.getElementById("fecha");
  const reloj = () => {
    const d = new Date();
    hora.textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
    fecha.textContent = d.toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" });
  };
  reloj();
  setInterval(reloj, 5000);

  // Los botones cambian el borde de la propia página.
  const botones = [...document.querySelectorAll("#estilos button")];
  const poner = (estilo) => {
    document.body.dataset.estilo = estilo;
    for (const b of botones) b.setAttribute("aria-pressed", b.dataset.estilo === estilo);
  };
  for (const b of botones) b.addEventListener("click", () => poner(b.dataset.estilo));
  poner(document.body.dataset.estilo);

  const nivel = document.getElementById("nivel"), valor = document.getElementById("valor");
  const llenar = () => {
    valor.textContent = `${nivel.value} %`;
    document.getElementById("borde").style.setProperty("--nivel", `${nivel.value}%`);
  };
  nivel.addEventListener("input", llenar);
  llenar();

  // El enlace ya apunta al último release; esto solo añade la versión, la fecha y el tamaño.
  fetch("https://api.github.com/repos/JansenDev/borde-rgb-web/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((r) => {
      const dia = new Date(r.published_at).toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });
      const apk = r.assets.find((a) => a.name === "BordeRGB.apk");
      const peso = apk ? ` Solo ${Math.ceil(apk.size / 1024)} KB.` : "";
      document.getElementById("version").textContent = `Versión ${r.tag_name.replace(/^v/, "")}, del ${dia}.${peso} Gratis. Para Android 8 o posterior.`;
    })
    .catch(() => {});
}
