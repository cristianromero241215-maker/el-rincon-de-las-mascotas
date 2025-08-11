# El Rincón de las Mascotas - Paquete listo para desplegar

## Qué incluye
- Backend (Node.js + Express) en `/backend`
  - Endpoint: `POST /crear-preferencia` -> crear preferencia de Mercado Pago
  - Webhook: `POST /webhook` para notificaciones
- Frontend estático en `/frontend` (index.html, styles.css, script.js)
- `.env.example` con variables sugeridas

## Cómo probar localmente
1. Ir a la carpeta `backend`:
   ```bash
   cd backend
   npm install
   ```
2. Configura variables de entorno:
   - puedes usar el `.env` incluido (ya trae el `MP_ACCESS_TOKEN` que proporcionaste).
3. Ejecuta el servidor:
   ```bash
   node server.js
   ```
4. Abre el frontend (en producción el backend sirve `/frontend`, pero en local puedes abrir `frontend/index.html` directamente o servirlo con un servidor estático).

## Desplegar en Render
- Crea un servicio Web con Node.js que apunte a la carpeta `backend`.
- Sube los archivos a un repo (GitHub).
- En los settings de Render, configura variables de entorno según `.env.example`.
- Asegúrate que el frontend esté disponible (puedes configurar la ruta estática del backend para servir `/frontend` o desplegar el frontend como sitio estático separado).

## Notas de seguridad
- No subas `.env` con credenciales a repos públicos.
- En producción usa HTTPS.
- Valida notificaciones (webhooks) desde Mercado Pago antes de marcar órdenes como pagadas.
