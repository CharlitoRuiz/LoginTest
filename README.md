
# Demo de Automatización de Login con CodeceptJS + Gherkin

Este proyecto es una prueba de concepto para automatizar el login en [the-internet.herokuapp.com](https://the-internet.herokuapp.com/login) utilizando:

- ✅ [CodeceptJS](https://codecept.io/)
- ✅ Sintaxis Gherkin (BDD)
- ✅ Page Objects
- ✅ Lectura de datos desde JSON
- ✅ Reporte HTML con [Mochawesome](https://github.com/adamgruber/mochawesome)
- ✅ Capturas de pantalla en fallos

---

## 🚀 Estructura del proyecto

```plaintext
.
├── codecept.conf.ts         # Configuración principal de CodeceptJS
├── features/                # Escenarios escritos en lenguaje Gherkin
│   └── login.feature
├── steps/                   # Definición de pasos Gherkin (Given, When, Then)
│   └── login_steps.ts
├── pages/                   # Page objects reutilizables
│   └── login_page.ts
├── data/                    # Archivos JSON con datos de prueba
│   └── login.json
├── output/                  # Capturas de pantalla y reportes generados
│   └── report.html
├── tsconfig.json            # Configuración de TypeScript (opcional)
├── package.json             # Dependencias y scripts del proyecto
└── README.md                # Documentación del proyecto

```
---

## 📦 Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tuusuario/codeceptjs-login-demo.git
   cd codeceptjs-login-demo

2. Instala dependencias:
   ```bash
   npm install

3. Ejecutar las pruebas
    ```bash
    npx codeceptjs run --features
---
Capturas de pantalla
- Se generan automáticamente si una prueba falla (screenshotOnFail).
- También puedes usar I.saveScreenshot() manualmente en los tests.
- Las imágenes quedan guardadas en /output y referenciadas desde el reporte HTML.

Autor
Carlos Ruiz
Líder Técnico QA @ BABEL GROUP
carlos.ruiz@babelgroup.com
