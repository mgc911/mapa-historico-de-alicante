# Mapa histórico de Alicante

Un mapa interactivo de la historia de Alicante. Pinchas un sitio del mapa y un guía te cuenta qué pasó ahí: de la Lucentum romana al castillo de Santa Bárbara, la Guerra Civil y las Hogueras.

## Cómo está hecho

Es una web estática, sin servidor ni proceso de compilación:

- `web/index.html`, `web/style.css`, `web/app.js`: la página, con el mapa de [Leaflet](https://leafletjs.com) y teselas de OpenStreetMap.
- `web/data/lugares.js`: **los lugares y las historias del guía**. Es el único fichero que hay que tocar para añadir o corregir un lugar.
- `web/vendor/`: Leaflet 1.9.4.
- `vercel.json`: Vercel publica la carpeta `web/` tal cual.

## Añadir un lugar

1. Abre `web/data/lugares.js` y copia una entrada.
2. Cambia `id`, `nombre`, `era` (una de las claves de `ERAS`), `fecha`, `lat`, `lng` e `historia` (uno o varios párrafos).
3. Opcional: `imprescindible: true` y un `emoji` para que salga como marcador grande con el nombre visible.
4. Si quieres fijar su sitio en el recorrido, añade su `id` en `ORDEN`, al principio de `web/app.js`. Si no, va al final.

## Verlo en tu ordenador

Abre `web/index.html` en el navegador, o sirve la carpeta con `npx serve web`.

## Sobre los textos

Las historias están escritas en tono divulgativo. Fechas y datos conviene contrastarlos con las fuentes enlazadas en cada ficha («Saber más») antes de darlos por definitivos.
