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
