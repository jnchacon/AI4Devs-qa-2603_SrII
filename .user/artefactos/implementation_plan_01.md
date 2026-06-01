# Plan de Implementación: Pruebas E2E con Cypress y BDD Cucumber

Este plan detalla el diseño técnico y los pasos de configuración para implementar las pruebas E2E de la interfaz "position" usando **Cypress + BDD Cucumber**, siguiendo los lineamientos de la teoría y nuestra skill actualizada.

## Decisiones de Diseño

1. **Formato de Pruebas:** Usaremos **BDD Cucumber** con archivos `.feature` escritos en Gherkin y definiciones de pasos (Step Definitions) en JavaScript/TypeScript, tal como prescribe la teoría y nuestra skill de testing.
2. **Estructura de Directorios:** Utilizaremos la estructura moderna de Cypress (`cypress/e2e/` y `cypress/support/step_definitions/`) en lugar de la carpeta antigua `/cypress/integration/`. Esto es consistente con Cypress 15 e ignora convenciones obsoletas.

---

## Cambios Propuestos

### 1. Dependencias del Proyecto

Instalaremos las siguientes librerías de desarrollo en la raíz del proyecto:
* `@badeball/cypress-cucumber-preprocessor` (preprocesador Cucumber oficial y activo en 2026).
* `@bahmutov/cypress-esbuild-preprocessor` (para empaquetar y compilar los archivos `.feature` de forma extremadamente rápida usando esbuild).
* `esbuild` (requerido por el preprocesador de esbuild).

### 2. Archivos de Configuración

#### [NEW] [cypress.config.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/cypress.config.js)
Configuraremos Cypress para que busque únicamente archivos `.feature` en `cypress/e2e/` y configuraremos el preprocesador en `setupNodeEvents`.

```javascript
const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin = require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild").createEsbuildPlugin;

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    specPattern: "cypress/e2e/**/*.feature",
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );
      return config;
    },
  },
});
```

#### [NEW] [.cypress-cucumber-preprocessorrc.json](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/.cypress-cucumber-preprocessorrc.json)
Configuraremos el preprocesador para indicar dónde buscar las definiciones de pasos:
```json
{
  "stepDefinitions": [
    "cypress/support/step_definitions/**/*.js"
  ]
}
```

### 3. Especificación de Pruebas (Gherkin)

#### [NEW] [position.feature](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/cypress/e2e/position.feature)
Escribiremos los escenarios de negocio en español usando lenguaje claro y declarativo (sin términos técnicos como IDs, clases CSS, etc.):

```gherkin
# language: es
Requisito: Gestión de Candidatos en el Tablero de la Posición

  Antecedentes:
    Dado que el usuario accede al tablero de la posición "Senior Full-Stack Engineer"

  Escenario: Carga correcta del tablero de la posición
    Entonces se debe mostrar el título de la posición en la cabecera
    Y se deben visualizar las columnas de las fases "Initial Screening", "Technical Interview" y "Manager Interview"
    Y los candidatos deben aparecer listados en sus respectivas columnas correspondientes

  Escenario: Cambio de fase de un candidato mediante arrastre
    Cuando el usuario arrastra al candidato "Carlos García" de la columna "Initial Screening" a la columna "Technical Interview"
    Entonces el candidato debe aparecer listado en la columna "Technical Interview"
    Y el sistema debe actualizar la fase del candidato en el backend correctamente
```

### 4. Definición de Pasos (Step Definitions)

#### [NEW] [positionSteps.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/cypress/support/step_definitions/positionSteps.js)
Implementaremos los pasos de Cypress correspondientes utilizando selectores accesibles, esperas automáticas y espías de llamadas API (`cy.intercept`).

* **Carga de Página:** Visitaremos la ruta `/positions/1` (ID del seed de la base de datos).
* **Verificación de UI:** Usaremos selectores basados en texto y la jerarquía de componentes del tablero.
* **Arrastre del Candidato:** Simularemos la interacción del drag & drop de `react-beautiful-dnd` utilizando la navegación por teclado (Space, ArrowRight, Space), que es la forma más limpia y robusta de probar interactividad accesible en Cypress.
* **Interceptación del Backend:** Usaremos `cy.intercept('PUT', '**/candidates/3').as('updateStage')` para espiar la petición del backend y certificar el `applicationId` y `currentInterviewStep` de destino.

---

## Plan de Verificación

### Pruebas Automatizadas
1. Ejecutar en modo interactivo para revisión visual del flujo:
   ```bash
   npx cypress open
   ```
2. Ejecutar en modo headless para validar que todo pase sin fallos en terminal:
   ```bash
   npx cypress run
   ```
