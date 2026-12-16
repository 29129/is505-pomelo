# Pomelo

Temporizador Pomodoro con intervalos de concentración y pausa. La prueba cubre el cambio de minuto y el redondeo del tiempo restante.

Demostración educativa de integración continua y despliegue continuo. Se conserva la licencia [MIT](LICENSE) del [proyecto original D-henrique/pomelo](https://github.com/D-henrique/pomelo/tree/4227817baa7d80aea788021852c1542aa0b5fbac).

## Verificación

Node.js 24 y npm. Las pruebas se ejecutan con `npm test` después de `npm ci --ignore-scripts`. La compilación con `npm run build` genera la carpeta `dist`. El contenedor de varias etapas sirve únicamente la salida estática.

GitHub Actions valida cada cambio de la rama `main` y las solicitudes de incorporación. La configuración de Vercel vuelve a ejecutar las pruebas en la compilación de producción. Si falla una prueba, no se publica esa versión.
