# Propuestas · La Paloma

Sitios de muestra para comercios de La Paloma (Rocha, Uruguay). Son estáticos: HTML, CSS y JS, sin dependencias ni build.

Cada propuesta es una plantilla con el diseño propio del local. Solo tienen datos reales el nombre, la ubicación (mapa y dirección) y el contacto. El resto son textos de relleno para completar con el comercio.

## Estructura

```
index.html              ← portada con todas las propuestas
el-grimorio/            ← una carpeta por comercio
  index.html
  css/styles.css
  js/main.js
la-cantina-mexicana/
arrecife/
```

## Plantillas de ejemplo

En `plantillas/` hay 8 diseños genéricos, sin datos de ningún comercio, con animaciones:

| Plantilla | Estilo | Movimiento |
|---|---|---|
| `nocturna/` | Bosque de noche, pergamino | Paralaje de pinos, estrellas, chispas, menú tipo libro con pestañas |
| `fiesta/` | Colorido, papel picado | Banderines que se mecen, sello giratorio, formas que cambian, tarjetas que se inclinan |
| `marea/` | Costero, azul y coral | Olas en capas, atardecer, burbujas, carrusel, pestañas verticales |
| `cafe/` | Cafetería / panadería | Vapor de la taza, texto en círculo, íconos que se dibujan, pizarra, ticket |
| `brasa/` | Parrilla / hamburguesería | Resplandor de fuego, humo, brasas, letras gigantes, filas que se encienden |
| `diario/` | Periódico, papel y tinta | Cabecera gótica que entra entintada, teletipo, reglas que se dibujan, carta en columnas, sello rojo |
| `bento/` | Mosaico de tarjetas en pastel | Mosaicos que aparecen escalonados, luz que sigue al mouse, estrella que gira, menú con filtros |
| `duo/` | Minimalista, pantalla dividida | Panel fijo que cambia de color y forma según la sección, menú en acordeón |

Todas comparten `plantillas/assets/base.css` y `plantillas/assets/motion.js`. Respetan la opción "reducir movimiento" del sistema y funcionan con teclado.

## Ver en local

Abrí `index.html` en el navegador, o levantá un servidor simple:

```bash
npx serve .
```

## Agregar una propuesta nueva

1. Creá una carpeta nueva, por ejemplo `nombre-del-local/`, con su propio `index.html`. Podés copiar una de las existentes como base.
2. En el `index.html` de la raíz, copiá un `<li>` de la grilla y cambiá el link, el nombre y la descripción.

## Qué completar en cada propuesta

Buscá estos textos de relleno en el `index.html` de cada carpeta:

- **Menú:** "Categoría N", "Nombre del plato", "Descripción del plato" y los precios `$ —`.
- **Menú:** "Texto breve sobre el menú."
- **El lugar:** "Título", "Texto de presentación del lugar." y las reseñas ("Reseña de un cliente." / "Nombre").
- **Horarios:** "Día" / "Horario" (La Cantina), "Turno" / "00:00 – 00:00" (Arrecife), "Horario de atención." (El Grimorio).
