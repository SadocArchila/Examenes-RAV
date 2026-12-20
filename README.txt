EXÁMENES RAV - SINCRONIZACIÓN ENTRE DISPOSITIVOS (PROTOTIPO)

1. Este paquete NECESITA un servidor Node.js; GitHub Pages por sí solo NO ejecuta server.js.
2. En tu ordenador instala Node.js 20 o superior.
3. Establece RAV_ADMIN_PASSWORD con una contraseña NUEVA de 12+ caracteres. No uses el antiguo código 000.
4. Ejecuta npm start y abre http://localhost:3000.
5. Para usar varios dispositivos, publica el paquete en un servidor HTTPS (por ejemplo, Render Web Service), configura RAV_ADMIN_PASSWORD como variable de entorno y DATA_DIR como directorio de almacenamiento persistente. Si usas Render, requiere disco persistente de pago o una base de datos externa; el sistema no incluye base de datos administrada.
6. El administrador entra como Sadoc Archila y la nueva contraseña; estudiante de ejemplo Ada Lopez / 512.
7. Al iniciar sesión, el dispositivo descarga el estado central. Al guardar se envían los cambios al servidor. Usa Sincronizar para refrescar los datos de otros dispositivos.

ADVERTENCIAS IMPORTANTES:
- Es un prototipo para pruebas, NO una plataforma escolar lista para producción.
- Los códigos de estudiantes se guardan en el archivo JSON del servidor sin cifrar. Cambia esto por hash y autenticación robusta antes de usar datos reales.
- Los cambios simultáneos pueden sobrescribirse (última escritura prevalece).
- No se importan automáticamente los datos antiguos de localStorage. Haz copia de seguridad antes de migrar.
- No tiene sincronización offline de cambios, ni avisos en tiempo real.
- No publiques el archivo data/rav.json ni guardes contraseñas en GitHub.
- No uses datos personales reales de menores hasta implementar seguridad, permisos, copias de seguridad y protección de datos apropiadas.
