# Exámenes RAV 2.0 · versión candidata para pruebas

Se conserva la web original de `index 3.html`, con sus exámenes, diplomas, logo, Firebase y PDF. Se añade el botón **Aula Musical RAV 2.0** tras iniciar sesión.

## Incluido y funcional en navegador
- Piano de 12 notas, escala y acorde usando Web Audio.
- Reconocimiento de notas y dictado de tres notas.
- Metrónomo ajustable de 40 a 220 BPM.
- Biblioteca de teoría básica.
- Progreso e insignias de práctica **solo locales**.
- Calendario personal **solo local**.
- Ayudante de teoría con respuestas predefinidas, **no IA**.
- Acceso al sistema original de diplomas y PDF.

## Pendiente de implementación completa
- Notificaciones push, temporizadores/fechas límite de exámenes, historial de intentos, corrección protegida en servidor, control de concurrencia, QR verificable y firma digital real, progreso y calendario sincronizados, copias de seguridad automáticas, almacenamiento de imágenes y asistente IA.
- **Las reglas Firestore incluidas son las existentes y NO protegen suficientemente las calificaciones.** No usar con alumnos reales o exámenes oficiales.

## Cómo probar
1. Copia tu `firebase-config.js` **actual** y sustituye el archivo de ejemplo incluido. No compartas contraseñas ni claves privadas.
2. Sube todos los archivos a una rama de pruebas o despliegue de prueba, **no a main**.
3. No reemplaces las reglas publicadas sin revisarlas y probarlas. `firestore.rules` es copia de las reglas recibidas.
4. Inicia sesión con una cuenta ficticia y abre `Aula Musical RAV 2.0`.
5. Prueba piano, oído, metrónomo, dictado, progreso y calendario en Safari y escritorio.
6. El progreso local no se sincroniza entre dispositivos. El botón de diplomas original permanece disponible.

La sintaxis se comprueba automáticamente, pero las llamadas reales a Firebase, el audio móvil y los flujos de exámenes requieren pruebas manuales. No se ha desplegado a GitHub.

## Corrección del error de acceso
Si aparece `Cannot read properties of undefined (reading 'login')`, significa que `window.ravCloud` no se ha inicializado. Esta versión muestra un error claro. Comprueba que los tres archivos `firebase-bridge.js`, `firebase-config.js` e `index.html` estén juntos y que la configuración Firebase de **pruebas** sea real. El ZIP incluye deliberadamente valores `REEMPLAZAR`: no sirven para iniciar sesión. Abre las herramientas del navegador para ver errores de carga/importación.
