// Reemplaza MP_PUBLIC_KEY si quieres usar otra
const MP_PUBLIC_KEY = "APP_USR-cbbf968c-ec48-4922-ab4d-571ddbac5406";
const mp = new MercadoPago(MP_PUBLIC_KEY, { locale: "es-MX" });

document.getElementById("btn-comprar").addEventListener("click", async () => {
  try {
    const resp = await fetch("/crear-preferencia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        precio: 150,
        descripcion: "Juguete para perro"
      })
    });

    if (!resp.ok) {
      const err = await resp.text();
      throw new Error(err || "Error creando preferencia");
    }

    const data = await resp.json();
    mp.checkout({ preference: { id: data.id } });
  } catch (err) {
    console.error("Error al iniciar pago:", err);
    alert("No se pudo iniciar el pago. Revisa la consola del servidor.");
  }
});
