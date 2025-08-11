import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import mercadopago from "mercadopago";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configuración de Mercado Pago
if (!process.env.MP_ACCESS_TOKEN) {
  console.warn("MP_ACCESS_TOKEN no configurado. Mercado Pago no funcionará hasta agregar la variable de entorno.");
} else {
  mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN });
}

// Ruta para crear preferencia de pago
app.post("/crear-preferencia", async (req, res) => {
  try {
    const { precio, descripcion } = req.body;
    if (!precio || !descripcion) return res.status(400).json({ error: "precio y descripcion requeridos" });

    const preference = {
      items: [
        {
          title: descripcion,
          unit_price: Number(precio),
          quantity: 1
        }
      ],
      back_urls: {
        success: process.env.BACK_URL_SUCCESS || "https://tu-dominio.com/success",
        failure: process.env.BACK_URL_FAILURE || "https://tu-dominio.com/failure",
        pending: process.env.BACK_URL_PENDING || "https://tu-dominio.com/pending"
      },
      auto_return: "approved",
      notification_url: process.env.MP_NOTIFICATION_URL || undefined
    };

    const response = await mercadopago.preferences.create(preference);
    res.json({ id: response.body.id });
  } catch (error) {
    console.error("Error crear-preferencia:", error);
    res.status(500).json({ error: "Error al crear preferencia" });
  }
});

// Webhook para notificaciones de Mercado Pago
app.post("/webhook", (req, res) => {
  console.log("Webhook MP recibida:", req.method, req.headers, req.body);
  // Aquí procesas la notificación: actualizar orden, inventario, enviar email, etc.
  res.sendStatus(200);
});

// Servir frontend estático si existe carpeta 'frontend' en despliegue
app.use(express.static(path.join(__dirname, "..", "frontend")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
