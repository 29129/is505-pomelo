# Pomelo · Control de proyectos y horas

Adaptación educativa de código abierto con interfaz web, API de Node.js y base de datos SQLite. Se conserva la licencia [MIT](LICENSE) del [proyecto original D-henrique/pomelo](https://github.com/D-henrique/pomelo/tree/4227817baa7d80aea788021852c1542aa0b5fbac).

## Aplicación

Requiere Node.js 24 y npm. Los scripts de npm test, build y start permiten probar, compilar y servir el proyecto. El puerto predeterminado es el 3000. La API y el sitio comparten el mismo origen.

## Datos de demostración

Cada navegador tiene su propio espacio, identificado por una cookie aleatoria. La API /api/workspace valida los registros y guarda una base SQLite por espacio. Los datos son ficticios. Esta demostración no sustituye un sistema de autenticación. Evita usar información personal.

El servidor local escribe en la carpeta .data o en DATA_DIR. El entorno de Vercel requiere un almacén privado de Vercel Blob conectado al proyecto. Su variable BLOB_READ_WRITE_TOKEN debe permanecer en el servidor. Si no existe esa conexión, la API en la nube rechaza las escrituras para evitar pérdidas silenciosas. El servidor comprueba la revisión y el ETag de la base al guardar para detectar ediciones simultáneas. Este modelo está pensado para conjuntos pequeños de datos.

La rama examen contiene la base de trabajo. La rama main es la demostración del flujo automatizado.
