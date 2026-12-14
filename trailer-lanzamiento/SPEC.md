# SPEC · «Nueva web · Enero 2027»

> Música: pista B del catálogo de HeyGen (`assets/audio/musica.wav`), 128 bpm. Golpe k en 0,025 + 0,46875·k s; compás n en 0,025 + 1,875·n s (1,9 · 3,775 · 5,65 · 7,525 · 9,4 · 11,275 · 13,15 · 15,025 · 16,9 · 18,775 · 20,65 · 22,525 · 24,4 · 26,275 · 28,15). Subida de energía en 15,0 s; la pista se apaga sola en 30-31 s.
> Pantallas: capturas reales de la web compilada desde Sanity a 390 px (×3). Los huecos «Foto propia» se rellenan con fotos reales de Paula y sus platos y se quita el aviso «Versión de revisión».

```text
GOAL:    quien lo ve sabe que Paula estrena web en enero, ve lo que tendrá (plan, recetas,
         recursos, Move Space, inglés y modo noche) y se queda con la dirección.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps, 30 s (900 frames).
LOOK:    fondo crema #F5F1E6; móvil en tinta #1E0A02 (radio 96, bisel 20); pantalla 600 x 1340.
         Tinta para el texto, blanco roto #FFFDF8 sobre tinta; salvia #C3D19D solo en campos.
         Kanile para titulares (84-200 px), Inter 700 en MAYÚSCULAS con tracking 0,22 em para
         etiquetas.
MOTION:  cambio de página = la nueva pantalla entra desde la derecha (0,4 s, power3.inOut) en el
         compás; dentro de cada parada la página se desplaza despacio (power1.inOut).
         Textos con máscara palabra a palabra; en el subidón, cortes secos en cada golpe.
SHOTS:   (texto entre y 168 y 1330; el móvil puede bajar de 1330 porque es imagen)
  recorrido 0-18,775 s
    gancho    0-3,775     Fotograma 0: móvil con la portada y «Mi nueva web»; «llega en enero» en 1,9.
    paradas   3,775-15,025  Una por compás, con etiqueta y frase:
                INICIO · «Asesoramiento 100 % online»
                ENCUENTRA TU PLAN · «Tu plan en un minuto»
                RECETAS · «Ideas rápidas para cada día»
                RECURSOS · «Guías y plantillas para descargar»
                MOVE SPACE · «Muévete en comunidad»
                ASESORAMIENTO · «Un plan hecho a tu medida»
    subidón   15,025-18,775 Fondo salvia; una pantalla distinta en cada golpe y una palabra cada
                dos: «Recetas», «Tu plan», «Español · English», «Modo noche».
  fecha     18,775-30 s
    18,775   La tinta sube; «Nueva web» y «Enero 2027» (200 px), con un bloque salvia detrás de «2027».
    20,65    paularomeroalimentacion.es
    22,525   Campo blanco: logo completo, «NUEVA WEB», «Enero 2027», la dirección y «Guarda la
             fecha»; la corchera entra abajo. Se mantiene hasta 30 s.
SONIDO:  whoosh en cada cambio de página y en el campo blanco; pop en «llega en enero» y en las
         palabras del subidón; subida que acaba en el impacto de «Enero 2027».
BANNED:  precios, logo en una esquina, filtros CSS sobre las fotos, brillos o partículas, tarjetas
         en fila, texto que se mueve mientras se lee, capturas atenuadas con un título encima.
QA:      0 s, 1,9 s, 4,5 s, 6,4 s, 8,3 s, 10,2 s, 12,0 s, 13,9 s, 15,1 / 16,0 / 16,9 / 17,9 s,
         19,5 s, 21,5 s, 24 s y 29,5 s.
```
