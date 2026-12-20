# Exámenes RAV · Integración Firebase experimental

Mantiene la interfaz y los módulos originales (exámenes, edición, partitura, resultados, diplomas, Ondas RAV, PDF, PWA). **No está validado para producción ni para datos reales de alumnos.**

## Configurar
1. En Firebase Authentication activa Email/Password y crea cuentas de prueba. La cuenta del administrador debe tener el UID configurado en firebase-config.js y firestore.rules.
2. Publica las reglas de firestore.rules en Firestore Database > Rules. Las reglas son de prototipo y requieren endurecimiento antes de producción.
3. En el panel original, añade cada alumno con nombre y su **UID de Firebase** en el campo que antes era código. No introduzcas contraseñas en ese campo.
4. Sube index.html, firebase-config.js, firebase-bridge.js, manifest.webmanifest, sw.js, icon-192.png, icon-512.png a una rama de pruebas de GitHub Pages.
5. Prueba con dos cuentas ficticias y dos dispositivos. No sustituyas la versión pública antes de probar.

## Limitaciones críticas
- La interfaz antigua se conserva pero no todas sus operaciones son transacciones Firestore; ediciones simultáneas pueden sobrescribirse.
- Los resultados de alumnos usan documentos por UID y un agregado de administración. La calificación de respuestas musicales y cambios de notas no están completamente sincronizados.
- Las reglas no validan en profundidad el contenido de las entregas; **un alumno podría falsificar una calificación**. No usar para exámenes reales.
- Las imágenes incrustadas pueden superar el límite por documento de Firestore. No se ha integrado Cloud Storage.
- Los documentos de alumnos y exámenes se leen por cualquier usuario autenticado, incluyendo respuestas correctas; se requieren reglas y modelos más estrictos.
- No se migran automáticamente los datos de localStorage. No hay garantía de uso offline de Firebase.
- Requiere revisión de permisos, privacidad, pruebas de navegador y sincronización.
