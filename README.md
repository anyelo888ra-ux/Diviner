# DIVINER

**DIVINER** es un juego web ligero de adivinanzas. Piensa en un personaje y responde preguntas para que el motor intente descubrirlo.

## Funciones actuales
- Catálogo inicial con personajes de videojuegos, anime, animación, creadores, deportes y música.
- Cinco respuestas: Sí, No, Probablemente, Probablemente no y No lo sé.
- Clasificación local de candidatos y selección de preguntas.
- Búsqueda de imágenes relacionadas en Wikimedia Commons al mostrar una adivinanza, con enlace a la fuente y datos de licencia/autor cuando están disponibles.
- Catálogo visual con carga diferida de imágenes.
- Interfaz adaptable y arte SVG propio.
- Sin cuentas ni backend: el juego básico funciona en el navegador.

## Tecnologías
- HTML, CSS y JavaScript ES modules.
- JSON para personajes, preguntas y categorías.
- Wikimedia Commons API para encontrar imágenes con licencias reutilizables.
- LocalStorage para preferencias locales.
- Service Worker para caché opcional.
- GitHub Pages como opción de alojamiento.

## Ejecutar localmente
Las peticiones fetch a JSON y los módulos JavaScript necesitan un servidor HTTP. Con Python:

```bash
python -m http.server 8000
```

Abre http://localhost:8000.

## GitHub Pages
En Settings → Pages, elige **Deploy from a branch**, selecciona `main` y la carpeta `/(root)`.

## Privacidad y recursos externos
Las respuestas de una partida se procesan en el navegador. Al buscar una imagen, el navegador consulta Wikimedia Commons. Las imágenes pertenecen a sus respectivos autores y pueden tener licencias diferentes; abre la fuente y revisa sus condiciones antes de reutilizarlas fuera del juego.

## Limitaciones conocidas
- El catálogo y el motor todavía son una primera versión y pueden equivocarse.
- Las imágenes dependen de la disponibilidad de Wikimedia Commons y de la conexión.
- Las propuestas de personajes no se envían a un servidor; no hay cuentas ni moderación central.
- La confianza mostrada es una puntuación orientativa del motor, no una probabilidad estadística calibrada.

## Contribuir
Las contribuciones deben incluir información correcta, respuestas coherentes y una fuente de imagen con licencia verificable. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia
MIT. Consulta [LICENSE](LICENSE).

## Progreso local (sin backend)
- Panel personal con partidas, aciertos y precisión.
- Colección de personajes acertados y cinco logros locales.
- Reto diario que se completa al acertar una partida durante el día.
- Todo se guarda en LocalStorage: no se crea una cuenta ni se envían estadísticas a un servidor.
- No existe todavía leaderboard global, ELO sincronizado, login ni IA conectada.
