

1. ¿Qué mejorarías si tuvieras más tiempo?
Contract Testing con JSON Schema.
Data Builders.
Retry inteligente para APIs externas.
Paralelización.
Reportes históricos.


2. ¿Cómo parametrizar ambientes?
ENV=qa
ENV=uat
ENV=prod

```bash
archivo:
config/
 ├── qa.json
 ├── uat.json
 └── prod.json
```

3. ¿Cómo manejar secretos?

Nunca hardcodear tokens.

GOREST_TOKEN=xxxxx

Usar:

.env
y en CI/CD:
GitHub Secrets
Documento seguro para compartir secretos.
    
    
4. ¿Cómo evitar flakiness?
Datos dinámicos.
No depender del orden de respuestas.
Esperas explícitas.
Reintentos controlados.
Limpieza de datos.
Ambientes estables.


5. ¿Cómo separar Smoke y Regression?

##  @smoke
CRUD happy path críticos

##  @regression
Negativos
Validaciones adicionales
Edge cases
Duplicados

##  Ejecutar:

```bash
npm run smoke
```

```bash
npm run regression
```

# PARTE 2 – CI/CD (Pipeline + Reportes)

## Implementación realizada

La solución incluye un pipeline CI/CD automatizado basado en GitLab CI/Jenkins que ejecuta las pruebas de Playwright + Cucumber de forma desatendida.

El pipeline realiza las siguientes actividades:

* Instalación automática de dependencias Node.js.
* Instalación de navegadores Playwright.
* Configuración del entorno de ejecución.
* Carga de variables seguras desde archivos protegidos del servidor CI.
* Ejecución automática de los escenarios Cucumber.
* Generación de reportes Allure.
* Publicación de artefactos para trazabilidad.
* Reintentos automáticos en caso de fallos transitorios.
* Limpieza de procesos al finalizar la ejecución.

Adicionalmente, el pipeline puede ejecutarse desde Jenkins o GitLab CI mediante runners dedicados y es fácilmente portable a GitHub Actions.

---

## Seguridad

Las credenciales sensibles (tokens, passwords, URLs privadas, secretos de integración) no están almacenadas en el repositorio.

Actualmente se gestionan mediante:

* Variables protegidas del servidor CI.
* Archivos seguros cargados durante la ejecución.
* Variables de entorno.

Ejemplo:

GOREST_TOKEN
API_URL
USERNAME
PASSWORD

Esto evita la exposición de información sensible en el código fuente.

---

## Evidencia y Trazabilidad

Cada ejecución genera:

* Logs completos del pipeline.
* Evidencia de ejecución.
* Reportes Allure.
* Resultados Cucumber JSON.

Los artefactos quedan almacenados durante una semana para auditoría y análisis posterior.

Artefactos generados:

* allure-results/
* allure-report/
* logs de ejecución

---

## Flexibilidad

La solución permite ejecutar distintos conjuntos de pruebas utilizando tags de Cucumber.

Ejemplos:

@smoke
@regression
@e2e

Lo que facilita ejecutar únicamente las pruebas necesarias según el contexto de la entrega.

---

# Respuestas Obligatorias

## 1. ¿Cómo harías para ejecutar solo Smoke en PR y Regression nightly?

Utilizaría tags de Cucumber.

Pull Request:

npx cucumber-js --tags "@smoke"

Ejecución nocturna:

npx cucumber-js --tags "@regression"

De esta manera se obtiene feedback rápido durante el desarrollo y una cobertura más amplia durante las ejecuciones programadas.

---

## 2. ¿Cómo manejarías variables sensibles (token GoRest) sin exponerlas en el repositorio?

Nunca almacenaría tokens directamente en el código.

Utilizaría:

* GitHub Secrets.
* GitLab Protected Variables.
* Jenkins Credentials.
* Variables de entorno.

Los secretos serían inyectados dinámicamente durante la ejecución del pipeline.

---

## 3. ¿Qué harías si el pipeline falla por intermitencia del API externo?

Implementaría:

* Retry automático para errores temporales.
* Monitoreo de disponibilidad del servicio.
* Registro detallado de errores.
* Alertas para identificar dependencias externas inestables.

Además diferenciaría claramente entre fallos de infraestructura y defectos funcionales.

---

## 4. ¿Cómo versionarías y almacenarías evidencias (reportes, logs) para auditoría?

Mantendría:

* Reportes Allure versionados por ejecución.
* Artefactos almacenados en el servidor CI.
* Historial de ejecuciones.
* Retención configurable según políticas del proyecto.

Para proyectos empresariales podría almacenarse en S3, Nexus o Artifactory.

---

## 5. ¿Qué métricas incorporarías (tiempo, estabilidad, flakiness rate) y dónde las verías?

Métricas principales:

* Duración total de ejecución.
* Tiempo promedio por escenario.
* Tasa de éxito.
* Tasa de fallos.
* Flakiness Rate.
* Tendencia histórica de ejecuciones.

Estas métricas serían visibles mediante:

* Allure Reports.
* Jenkins Dashboard.
* GitLab CI Analytics.
* Grafana.
* Prometheus.
* Power BI.
