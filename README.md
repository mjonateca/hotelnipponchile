# Hotel Nippon Santiago Redesign

Sitio Next.js para una version moderna y responsive de Hotel Nippon Santiago, basado en contenido e imagenes reales extraidas de `https://www.hotelnippon.cl`.

## Correr el proyecto

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Imagenes

Las imagenes reales se guardan en:

```bash
public/images/hotel-nippon/
```

Para volver a descargarlas y optimizarlas:

```bash
node scripts/download-assets.mjs
```

El script descarga JPG originales desde la CDN Bitrix del sitio actual y genera WebP/AVIF con `sharp`.

## Cambiar enlace de reserva

El enlace principal esta en:

```bash
data/rooms.ts
```

Variable `bookingBase`. Los CTA de cada habitacion usan los `selected_room_type` encontrados en RoomCloud.

## Pendientes por validar con el hotel

- Metraje real de Habitacion Individual, Habitacion Triple y Habitacion Doble - Dos Camas. La web actual muestra valores dudosos como 3 m2 y 9 m2; no se publican como definitivos.
- Estado operativo actual de Restaurant Viñas de Chile. La home dice "Cerrado momentaneamente", mientras su pagina interna conserva informacion comercial.
- Si la capacidad de "Cocktail: 320" del Salon Gran Emperador debe comunicarse junto al mensaje general de "hasta 250 invitados".
- Endpoint real para formulario de contacto. Por ahora usa `mailto:` preparado desde `handleSubmit`.
