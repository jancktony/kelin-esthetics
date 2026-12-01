# Kelin Esthetics: sitio web

Es un centro de estética facial y corporal en **Riohacha, La Guajira (Colombia)**.
- Instagram: https://www.instagram.com/kelin_esthetics (@kelin_esthetics)
- WhatsApp (reservas): https://wa.me/573245321414 (+57 324 532 1414)
La investigación de servicios, precios de referencia y normas está en `docs/investigacion/01-tratamientos-y-mercado.md`.

## Identidad visual (estándar 14: la decide la clienta, no se inventa)
- **Nombre:** Kelin Esthetics
- **Logo (para la web usar los PNG transparentes):**
  - `docs/marca/logo-kelin-esthetics-transparente.png`: logo completo para fondos claros
  - `docs/marca/logo-kelin-esthetics-claro-transparente.png`: versión crema para fondos oscuros
  - `docs/marca/monograma-kelin-transparente.png`: solo la K, para favicon o encabezado
  - Original: `docs/marca/logo-kelin-esthetics.jpg` (1600×1600, sobre fondo crema). Es un monograma "K" de trazo fino en dorado champaña, con una "C" envolvente. Debajo va el nombre en serif.
- **Colores extraídos del logo:**
  - Crema (fondo): `#F2EADD`
  - Moca o taupe (texto del nombre): `#9C785A`
  - Dorado champaña (trazo del monograma): luces `#D8C8B8`, medios `#B09878` y sombras `#907058`
- **Tipografía:** el nombre usa una serif clásica de contraste suave, de estilo cercano a *Playfair Display* o *Cormorant*. La tipografía exacta está **por confirmar** con la clienta. Para el texto corrido se sugiere una sans limpia.
- **Tono:** elegante, cálido, minimalista y femenino, sin estridencias. Mucho espacio en blanco.

## Pendiente (Por conectar)
Dirección exacta y horarios, precios reales, aparatología con aval INVIMA, certificaciones, fotos del local, testimonios, sistema de reservas y dominio.

## Reglas
- No prometer centímetros ni resultados garantizados. No ofrecer actos médicos (ver la investigación §4).
- No inventar datos. Lo que falte se muestra como "Por conectar" y los precios de ejemplo se marcan como tales.
- Los PNG transparentes salen del JPG original. Si la clienta tiene el archivo vectorial (SVG, AI o PDF), se prefiere ese.
- Reservas por WhatsApp: los botones deben abrir `https://wa.me/573245321414?text=` con un mensaje prellenado según el servicio.

## Publicación
- Repositorio: https://github.com/jancktony/kelin-esthetics (rama `main`)
- Vercel: proyecto `kelin-esthetics` conectado al repositorio. Cada push a `main` se publica en https://kelin-esthetics.vercel.app

## Working preferences
- Antes de publicar cualquier cambio, mostrar una vista previa (artefacto) y esperar la aprobación de la persona; nunca hacer push a `main` ni desplegar sin ese visto bueno.
