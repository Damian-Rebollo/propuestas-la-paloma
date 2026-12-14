# Propuestas · La Paloma

Sitios de muestra para comercios de La Paloma (Rocha, Uruguay). Son estáticos: HTML, CSS y JS, sin dependencias ni build.

## Estructura

```
index.html          ← portada con todas las propuestas
el-grimorio/        ← una carpeta por comercio
  index.html
  css/styles.css
  js/main.js
```

## Ver en local

Abrí `index.html` en el navegador, o levantá un servidor simple:

```bash
npx serve .
```

## Agregar una propuesta nueva

1. Creá una carpeta nueva, por ejemplo `nombre-del-local/`, con su propio `index.html`. Podés copiar `el-grimorio/` como base.
2. En el `index.html` de la raíz, copiá un `<li>` de la grilla y cambiá el link, el nombre y la descripción.

## Publicar con GitHub Pages

Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`.
Cada propuesta queda en `https://<usuario>.github.io/propuestas-la-paloma/<carpeta>/`.

## Pendientes · El Grimorio

- Precios del menú (están como `$ —`).
- Horarios reales.
- Confirmar con el local los ítems del menú. Muzzarella, pepperoni, cheddar y panceta, smash burgers, fainá y cerveza de guayabo salen de reseñas; el resto es de ejemplo.
- Fotos propias del local (hoy la página usa ilustraciones en SVG).
- "Rock": una reseña dice "un lugar con mucho rock". Confirmar si se refiere a la música.

## Pendientes · La Cantina Mexicana

- Precios del menú (están como `$ —`). Todos los platos salen de reseñas; falta confirmar la carta completa.
- Horarios: se usaron los de Wanderlog (jue–vie 19–23:30; sáb–dom 12–15:30 y 19–23:30; lun–mié cerrado). Otras guías difieren.
- Formas de pago: casi todas las reseñas dicen efectivo o transferencia, sin tarjetas. Una guía dice que aceptan tarjeta.
- Confirmar si el 099 431 358 tiene WhatsApp; por ahora solo figura para llamar.
- Wanderlog dice que tacos, quesadillas, nachos y enchiladas están marcados sin gluten en la carta: no lo puse en la página hasta confirmarlo.
- Fotos propias del local.

## Pendientes · Arrecife

- Precios del menú (están como `$ —`). Las categorías salen del sitio oficial de Turismo Rocha; los platos, de reseñas. Falta la carta completa y los "platos de autor".
- Horarios: el sitio oficial solo dice "abierto todo el año". Los turnos (12–16 y 20–00) coinciden en Wanderlog y Sluurpy, pero los días no: una fuente dice abierto todos los días y otra dice domingo cerrado y sábado solo al mediodía.
- Confirmar si el espacio de juegos para chicos sigue estando (sale de una reseña y de Wanderlog).
- No se encontró WhatsApp; el 4479 6837 es un fijo.
- Fotos propias del local.
