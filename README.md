# Arquitetura ScreenPlay para automatizacion de ETC Parking WebUI  

## Descripción
Este proyecto contiene pruebas automatizadas utilizando Cucumber.js y Playwright/JS bajo una arquitectura modular para validar la funcionalidad de la aplicación web.

## Incluye:

Cucumber.js para pruebas BDD.
Playwright libreria para automatizacion
Allure como generador de reportes visuales.
Soporte para integración con npm y configuración CI/CD.

## Requirementos
Antes de comenzar, asegúrese de tener Node.js y npm instalados. Puede descargarlos desde el sitio web oficial de Node.js.


## Estrucutra del proyecto
El proyecto sigue la arquitectura Screenplay y se estructura de la siguiente manera:

```bash
ETC-PARKING-WEBUI
├── node_modules                 # Dependencias instaladas por npm
├── src
│   ├── features/                # Escenarios escritos en Gherkin
│   │   ├── products/
│   │   │   ├── products_general.feature
│   │   ├── carts/
│   │   │   ├── carts_general.feature
│   │   ├── users/
│   │   │   ├── login_general.feature
│   ├── interactions/            # Interacciones con la UI
│   │   ├── example_interaction.js
│   ├── model/                   # datos del negocio
│   │   ├── example_data.js
│   ├── questions/               # Validaciones o aserciones
│   │   ├── example_question.js
│   ├── reports/                 # Archivos relacionados con reportes
│   │   ├── allure-results       # Resultados de Allure
│   ├── resources/               # Recursos estáticos o configuraciones adicionales
│   │   ├── example_resource.js
│   ├── services/                # pruebas a servicios
│   │   ├── example_service.js
│   ├── step_definitions/        # Definiciones de pasos para los escenarios .step
│   │   ├── users/
│   │   │   ├── login.steps.js
│   ├── support/                 # Archivos relacionados con soporte de la autoamtizacion
│   │   ├── hooks.js             # Gestion acciones antes y despues de la automatizacion
│   │   ├── words.js             # Contexto global para integracion de la automatizaciones
│   ├── tasks/                   # Tareas a realizar deben ir presedidas de to_
│   │   ├── users/
│   │   │   ├── to_do_example.js
│   ├── ui_interface            # Localizadores en el Dom deben finalizar en _page
│   │   ├── users/
│   │   │   ├── example_page.js
│   ├── utils                   # Funciones y herramientas reutilizables
│   │   ├── exampleUtils.js
├── test                        # Pruebas unitarias u otros tipos de pruebas adicionales
│   ├── exampleTest.js
├── test.conf.js                # Configuración principal de herramientas usada en automatizacion
package-lock.json               # Información sobre la instalación de dependencias
package.json                    # Dependecias del proyecto
README.md                       # Informacion general del proyecto 

```


##  Instalación y requisitos

## Comprueba que Node están instalados ejecutando:
```bash
node -v
npm -v
```
## Clonar Repositorio:
```bash
git clone <URL_DEL_REPOSITORIO>
cd AUTOMATIONEXERCISEBBD
```

## Instalar dependencias:
```bash
npm install
```

## Run escenarios o .feature:
```bash
npx cucumber-js \
  --require src/step_definitions/**/**/*.js \
  --require src/support/world.js \
  --require src/support/hooks.js \
  --format allure-cucumberjs/reporter \
  --format progress-bar \
  --format-options '{"resultDir": "allure-results"}' \
  --parallel 1 \
  src/features/tarifas/name.feature

```
```bash
```

## Run con tags
```bash

npx cucumber-js \
  --require src/step_definitions/**/**/*.js \
  --require src/support/world.js \
  --require src/support/hooks.js \
  --format allure-cucumberjs/reporter \
  --format summary \
  --format-options '{"resultDir": "allure-results"}' \
  --tags "@CP01 or @CP0X or @CPZ" \
  --parallel 1 \
  src/features/


```
```bash
o
```

## Run dry Run Playwright
```bash
npx playwright test --ui

```

## Instalar dependencias reporte global:
```bash
npm install -g allure-commandline
```

## Generar Reporte:
```bash
npx allure generate allure-results --clean -o allure-report
```

## Abrir Reporte HTML:
```bash
npx allure open allure-report

```

## Navegador interativo Playwright
```bash
npx playwright codegen tuPaginaWeb.com

```

## verificar instalacion Java para reporte:
```bash
java -version
```bash
o
```
```bash
echo $JAVA_HOME
```
## IMPORTANTE!!! Se requiere tener el archivo .env con las variables en root del proyecto para ejecucion exitosa

# example .env 

```bash
##############################################
# USER LOGIN
##############################################
USER_EMAIL_ADMIN=your_user
USER_PASSWORD=your_password
SECURIDAD_URL=https://url.example.com
##############################################
# POSTGREST 
##############################################
DB_USER_POSTGRES=your_user
DB_HOST_POSTGRES=your_host
DB_NAME_POSTGRES=your_bbdd_name
DB_PASSWORD_POSTGRES=your_password
DB_PORT_POSTGRES=your_port
SCHEMA=your_schema_bbdd
##############################################
# SQLLITE MINILIST
##############################################
SSH_HOST_SQLITE=your_host
SSH_USER_SQLITE=your_user
PASSWORD_SSH_SQLITE=your_password
API_URL_CHECK_PAN=https://api.example.com
##############################################
```
