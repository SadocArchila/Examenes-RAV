# Exámenes RAV 2.1 · actualización de pruebas

## Mejoras
- Aula de práctica con piano, oído y metrónomo.
- Progreso de práctica e insignias sincronizados en Firestore por UID.
- Agenda personal sincronizada en Firestore por UID.
- Conserva el código de la web original, sus diplomas y su sistema de exámenes.

## Para instalar
1. Haz copia de seguridad de tu web y datos. Prueba en una rama separada.
2. **Reemplaza el archivo de ejemplo `firebase-config.js` por el tuyo que ya funciona.** Nunca uses los valores REEMPLAZAR.
3. En Firestore Rules agrega los dos bloques de `firestore-additions.rules` dentro de la regla principal; no pegues ese fragmento como archivo completo.
4. Publica los archivos `index.html`, `firebase-bridge.js`, `rav21.js` y el resto de archivos PWA en la rama de pruebas.
5. Prueba con cuentas ficticias desde dos dispositivos.

## Limitaciones
- Las insignias son de práctica, no calificaciones oficiales; el usuario puede incrementar su progreso y no debe usarse como evaluación.
- La agenda sincronizada puede perder cambios si se edita simultáneamente desde varios dispositivos.
- **La seguridad de las calificaciones y respuestas del sistema original no se ha corregido**; siguen siendo necesarios cambios de modelo y corrección confiable en servidor.
- No se incluyen todavía notificaciones push, QR verificables, asistente IA ni backups automáticos.
- No se ha realizado prueba real contra Firebase. No sustituir la versión pública sin verificar.
