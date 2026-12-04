# Fuentes de los fondos

- Paper Texture. Paquete vanilla original `@paper-design/shaders@0.0.82`, obtenido de `https://cdn.jsdelivr.net/npm/@paper-design/shaders@0.0.82/+esm`. Shader y preset Default de https://shaders.paper.design/paper-texture. El bundle incluye un comentario inicial para excluir diagnósticos del código externo. Licencia Apache 2.0 en LICENSE-paper.txt, atribución en NOTICE-paper.txt.
- Topography Background. Renderer WebGL y shaders de https://animate-ui.com/r/backgrounds-topography.json. Se conservan los shaders, la tabla de ruido y los valores por defecto. El controlador en fondos.js usa eventos nativos, resortes y las curvas de aceleración del original. Copyright (c) 2025 Elliot Sutton. Licencia en LICENSE-topography.txt. Referencia de comportamiento en https://animate-ui.com/docs/backgrounds/topography.

Los colores se adaptaron a El Camello. Papel es el fondo aprobado de C-17. Topography se conserva como alternativa de revisión.

La máscara vectorial valle-mascara.svg delimita el terreno, el sol y las nubes de la ilustración del footer para mostrar el papel en su cielo.

`papel-naranja.webp` es el fondo aprobado de Instalaciones en C-17: render estático de Paper Texture con preset Default y semilla 4, papel naranja `#A93B12` y sombras `#7F2C0D`, a 1600 × 1000 px. Pesa 141.328 bytes y conserva la licencia Apache 2.0 y atribución del shader original. Corresponde a la anterior variante `papel2`. Se retiraron los derivados y el componente de las otras variantes de esta sección. Los originales fotográficos permanecen fuera del repositorio. El recurso original de topografía, conservado para evaluar otras secciones, sigue disponible.
