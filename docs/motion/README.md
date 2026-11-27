# PRISMA ASSIST — entrada oficial

La única entrada del hero es `src/animations/FadeIn.ts`: una animación de opacidad de 0 a 1 sobre toda la composición, durante **450 ms**, con `cubic-bezier(0.23, 1, 0.32, 1)` y fondo blanco.

No hay selector de variantes ni lectura de parámetros URL para animaciones. Los parámetros históricos no cambian la entrada. Las implementaciones retiradas permanecen disponibles exclusivamente en el historial Git.

`useMobileIntroduction` conserva la alineación de cámara móvil, la cancelación ante interacción y la habilitación del Carousel al terminar. `prefers-reduced-motion` omite la entrada; navegación interna y vuelta atrás conservan el comportamiento previo. Los efectos temporales se cancelan al terminar o desmontar.

El marcado compartido `CinematicText` se conserva para mantener exactamente la composición tipográfica aprobada; sus letras no tienen animación de entrada individual.

Tilt y hover, selector claro/oscuro, microinteracciones, Carousel y Scroll Stack son independientes y siguen funcionando. La demo `/testar` no utiliza la entrada del hero.
