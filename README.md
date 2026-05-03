# MatesDev - Tienda (Scaffold)

Este repo contiene un scaffold mínimo para una tienda de "mates para programadores" con Next.js (App Router), TypeScript, Tailwind y Supabase.

Descripción rápida
- Stack: Next.js + TypeScript + Tailwind
- BBDD y Auth: Supabase
- Pagos: MercadoPago (Checkout Pro)

Archivos principales
- .env.example - variables de entorno que debes completar
- sql/schema.sql - esquema SQL para ejecutar en Supabase
- sql/seed.sql - seed con 6 productos de ejemplo
- lib/supabaseClient.ts - cliente público (frontend)
- lib/supabaseAdminServer.ts - cliente servidor (service role)
- pages/api/checkout/create-preference.ts - endpoint stub para crear preference MP
- pages/api/mercadopago/webhook.ts - endpoint stub para recibir webhooks

Primeros pasos (local)
1. Copiar .env.example a .env.local y completar variables.
2. Crear proyecto en Supabase y ejecutar sql/schema.sql en SQL editor.
3. Ejecutar sql/seed.sql después de crear bucket 'products' y subir imágenes (opcional).
4. Instalar dependencias con pnpm: `pnpm install`.
5. Ejecutar en dev: `pnpm dev`.

Notas
- Los endpoints server y las integraciones con Supabase y MercadoPago son stubs - implementar la lógica de negocio y la seguridad.
- No expongas SUPABASE_SERVICE_ROLE_KEY en el cliente.
