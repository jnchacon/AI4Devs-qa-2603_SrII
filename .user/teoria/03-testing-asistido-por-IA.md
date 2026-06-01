# 📋 Testing Asistido por AI 🔴 — 20 min

[Antonio Pérez](https://training.lidr.co/members/32741395 "Antonio Pérez")

⌛ Tiempo estimado: 20 min

# 1⃣ Conceptos Básicos

**Definición:** El testing asistido por IA utiliza técnicas de inteligencia artificial y aprendizaje automático para mejorar la eficacia y eficiencia de las pruebas de software. Estas técnicas pueden ayudar en la generación de casos de prueba, la identificación de errores y la automatización de tareas repetitivas.

**Importancia:** El testing asistido por IA permite a los equipos de desarrollo y QA mejorar la calidad del software, reducir el tiempo de prueba y descubrir errores que podrían pasarse por alto con métodos tradicionales.

> 🎯 **Alcance de esta sesión:** Esta sección ofrece una **visión panorámica** del ecosistema de testing con IA en 2026. Los temas específicos ya cubiertos en sesiones anteriores **NO se repiten aquí**:

> **Generación Automática de Casos de Prueba:**

> - **IA aplicada al flujo E2E** (Playwright MCP/CLI, agentes de navegador como Stagehand y Browser Use, prompting para tests E2E) → ver sección **"1- Pruebas de Integración y E2E"**.
>     

> - **Generación de Gherkin con IA y BDD asistido** → ver sección **"2- BDD"**.
>     

> **Automatización de Tareas Repetitivas:**

> Aquí nos centramos en lo transversal: la **taxonomía** del paradigma, las **categorías de herramientas** que un developer debe conocer, las **limitaciones reales** y los **criterios de selección** entre opciones.

# 2⃣ IA Tradicional (ML) vs IA Generativa (LLMs) en Testing

Una de las distinciones más útiles que un developer puede hacer en 2026 es **separar** estos dos enfoques. Confundirlos lleva a elegir la herramienta equivocada para el problema.

## IA Tradicional (Machine Learning clásico)

Modelos entrenados para tareas específicas (clasificación, regresión, anomaly detection, reinforcement learning).

**Características:**

- **Determinismo alto:** salidas reproducibles dado el mismo input.
    
- **Coste por inferencia bajo y predecible.**
    
- **Trazabilidad mejor:** matrices de confusión, métricas estables.
    
- **Latencia milisegundos.**
    

**Casos donde sigue siendo SUPERIOR a los LLMs:**

- Detección de anomalías en datos (drift de inputs, fallos de carga).
    
- Predicción de **flakiness** de tests basada en histórico de runs.
    
- Optimización y priorización de suites (test impact analysis).
    
- **Self-healing a nivel de selector** (Healenium): LCS + gradient boosting, sin LLMs.
    
- Generación de unit tests determinista en lenguajes tipados (Diffblue Cover usa RL sobre bytecode Java, no LLMs).
    

## IA Generativa (LLMs)

Modelos de lenguaje de propósito general entrenados con texto y código.

**Características:**

- **No-determinismo por defecto** (depende de temperatura, seed, proveedor).
    
- **Coste alto y variable**, en tokens.
    
- **Trazabilidad peor:** requiere logging explícito de prompts y outputs.
    
- **Latencia segundos.**
    

**Casos donde son SUPERIORES:**

- Generación de tests desde una user story o PRD.
    
- Comprensión semántica de errores ("este test falló porque el endpoint cambió de /v1 a /v2").
    
- **Self-healing semántico** ("el botón que decía 'Add to cart' ahora dice 'Buy now'").
    
- Debugging conversacional, refactoring sugerido.
    
- Cobertura de casos borde que requieren leer documentación o issues.
    

## Regla práctica para el aula

> 💡 Los equipos más efectivos en 2026 **combinan ambos enfoques**: ML clásico para tareas estables y de alto volumen (selector healing, flakiness prediction), LLMs para tareas que requieren comprensión semántica del dominio. Nunca usar LLMs para algo que un modelo determinista resuelve mejor y más barato.

# 3⃣ Generación de Tests Unitarios con IA

> Esta categoría es distinta de la generación de tests E2E (cubierta en la sección 1) y de la generación de Gherkin (cubierta en la sección 2). Aquí hablamos de unit tests: funciones puras, lógica de negocio, módulos aislados.

## 1. Qodo (antes CodiumAI)

- **Rebranding:** CodiumAI → Qodo en 2024.
    
- **Productos a 2026:**
    
    - **Qodo Gen:** plugin de IDE para VS Code y JetBrains. Genera funciones, sugiere unit tests, fija errores. Más de 682.000 instalaciones VS Code y ~492.000 JetBrains.
        
    - **Qodo Merge** (basado en el OSS PR-Agent, ~8.500 ⭐): revisión automatizada de PRs en GitHub, GitLab, Bitbucket y Azure DevOps.
        
    - **Qodo Cover:** análisis y mejora de cobertura en CI/CD.
        
    - **Qodo Command (CLI):** agentes configurables para CI, webhooks o vía MCP.
        
- **MCP server propio:** Qodo expone sus agentes y context engine multi-repo vía MCP, lo que lo convierte en uno de los primeros productos de testing con MCP server agentic.
    
- **Pricing 2026:**
    
    - Plan **Developer gratuito** (30 PR reviews/mes + 250 créditos IDE/CLI).
        
    - **Teams**: 30 USD/usuario/mes (anual) o 38 USD (mensual), 2.500 créditos/usuario/mes.
        
    - **Enterprise** custom (referencias ~45 USD/usuario/mes), SOC 2 Type II y on-premise.
        
    - Modelos premium consumen más créditos: Claude Opus = 5 créditos, Grok 4 = 4 créditos.
        
- **Hito reciente:** **Qodo 2.0** (febrero 2026), arquitectura multi-agente con context engine que considera historial de PRs.
    
- **Categoría:** Visionary en Gartner Magic Quadrant 2025 para asistentes de coding con IA. 40M USD de Series A en septiembre 2024.
    

## 2. Diffblue Cover

- **Foco:** exclusivamente Java (JUnit 4/5, TestNG, Spring). **NO aplica a stack JS/TS.**
    
- **Tecnología:** reinforcement learning sobre bytecode, **NO LLMs**. Garantiza que los tests siempre compilan y son deterministas.
    
- **Estado 2026:** "Next generation of Diffblue Cover" lanzada en noviembre 2025 con LLM-Augmented Intelligence (combina su RL con LLMs aprobados por el cliente) y Guided Coverage Improvement.
    
- **Adopción enterprise:** Goldman Sachs, JPMorgan, Citi, Cisco, AstraZeneca, ING.
    
- **Por qué mencionarlo en clase:** es el ejemplo más claro de **IA tradicional ganando a LLMs en un nicho específico**. Útil para argumentar contra el "todo se hace con LLM en 2026".
    

## 3. EarlyAI / [Early.ai](http://early.ai/)

- Activo a 2026 con foco TypeScript/JavaScript pero tracción muy menor frente a Qodo.
    
- Generación de unit tests "verdes y rojos" (casos felices y casos de bug) integrada como extensión de VS Code.
    
- Mención como ejemplo de competidor especializado JS/TS.
    

## 4. Cursor / Copilot generando tests directamente

- Para muchos casos en stack JS/TS, un buen prompt en Cursor o Copilot da tests Vitest/Jest correctos sin necesidad de Qodo.
    
- Qodo gana cuando se necesita coverage agentic, política consistente entre repos y review automatizada.
    

## 5. ⚠ Atención: Meticulous

- A pesar de su nombre y posicionamiento, **NO genera unit tests**: pertenece a la categoría de regresión visual/E2E autogenerada desde recordings de sesiones reales.
    
- Mencionar para que el alumno no se confunda al verlo listado como "AI testing tool".
    

# 4⃣ Plataformas SaaS de Testing con IA — Panorama

Vista taxonómica de las plataformas que un developer puede encontrarse en producción. Para cada una se indica foco, modelo y cuándo elegirla. **No incluimos detalle de uso**: el alumno se familiariza con el panorama.

![Sin título.png](https://media1-production-mightynetworks.imgix.net/asset/46948660-c479-44e5-af82-94546d22596a/Sin_t_tulo.png?ixlib=rails-4.3.1&fm=jpg&q=75&auto=format&w=1400&h=1400&fit=max&impolicy=ResizeCrop&constraint=downsize&aspect=fit "Sin título.png")

> 💡 **Cómo usar esta tabla en clase:** No memorizar herramientas. El objetivo es que el alumno entienda los **ejes de decisión**: ¿open source o SaaS?, ¿self-service o servicio gestionado?, ¿basado en DOM o en visión?, ¿nicho enterprise o startup?

# 5⃣ Visual Regression Testing con IA

Categoría complementaria al testing funcional. Detecta cambios visuales no intencionados en la UI (colores, layout, fonts, spacing) comparando capturas con baselines.

![image.png](https://media1-production-mightynetworks.imgix.net/asset/c14b8eff-4272-4213-ac41-a7158a82024d/1e52c32fc7bd80d4.png?ixlib=rails-4.3.1&fm=jpg&q=75&auto=format&w=1400&h=1400&fit=max&impolicy=ResizeCrop&constraint=downsize&aspect=fit "image.png")

> 💡 **Recomendación coste/uso:** Chromatic si Storybook, Percy si BrowserStack, Applitools si suite grande. Para enseñar el concepto sin coste: `toHaveScreenshot()` de Playwright + Argos CI o Lost Pixel.

# 6⃣ Detección de Anomalías y Observabilidad con IA

El testing **shift-left** (pre-release) se complementa cada vez más con **shift-right** (en producción). En 2026 esto es una tendencia consolidada.

- **Datadog Synthetics con AI:** monitorización sintética con detección de anomalías sobre series temporales (latencia, error rates) usando ML clásico, y capa de "AI insights" para resumir incidentes con LLM.
    
- **Sentry Session Replay + AI:** replay de sesiones reales con resumen IA de errores. Útil para reproducir bugs encontrados en producción.
    
- **LogRocket:** identificación de regresiones en frontend (rage clicks, dead clicks, errores nuevos vs base) usando ML, con resúmenes generados por LLM.
    
- **Bird Eats Bug:** adquirido por BrowserStack en 2024, integrado en su suite. Permite enviar bugs con replay automático que un LLM resume y categoriza.
    

> 💡 **Mensaje pedagógico clave:** la observabilidad con IA en producción **complementa** al testing pre-release, no lo sustituye. Un equipo maduro tiene ambos.

# 7⃣ Self-Healing Tests por Categorías

El término "self-healing" es marketing en muchos vendors, pero hay tecnología real organizada en tres niveles. Conviene que el alumno conozca las diferencias para evaluar promesas comerciales.

![image.png](https://media1-production-mightynetworks.imgix.net/asset/ecf5eb83-08bb-4687-b6b2-658bf28f1485/fb917e04e50181c3.png?ixlib=rails-4.3.1&fm=jpg&q=75&auto=format&w=1400&h=1400&fit=max&impolicy=ResizeCrop&constraint=downsize&aspect=fit "image.png")

> ⚠ **Mensaje crítico al alumnado:** el self-healing **no es magia**. Es una compensación entre velocidad de mantenimiento y **riesgo de enmascarar regresiones reales**. Un test que se "auto-cura" cuando un botón crítico desaparece de la UI es exactamente un fallo que NO queremos auto-curar. Siempre hay que revisar diffs, nunca aceptar healings ciegamente.

# 8⃣ Test Data Generation con IA

![image.png](https://media1-production-mightynetworks.imgix.net/asset/812b0182-26ac-4ee0-8e3e-986894ff27a4/670bd22b237d900e.png?ixlib=rails-4.3.1&fm=jpg&q=75&auto=format&w=1400&h=1400&fit=max&impolicy=ResizeCrop&constraint=downsize&aspect=fit "image.png")

> 💡 **Mensaje clave:** Faker.js y [Tonic.ai](http://tonic.ai/) resuelven problemas distintos. No son competidores: Faker es para mocks rápidos en tests; Tonic es para anonymizar bases de datos enteras de forma segura.

# 9⃣ Buenas Prácticas Transversales

1. **Selección de herramientas:** evalúa según casos de uso reales del equipo, no según hype. Un free tier de Octomind o Argos puede valer más que un Mabl mal explotado.
    
2. **Combinar IA tradicional y generativa:** usa ML clásico donde gane (selector healing, anomaly detection) y LLMs donde aporten (generación, comprensión semántica).
    
3. **Trazabilidad de prompts:** cuando uses LLMs, **versiona los prompts** junto con el código de tests, y registra outputs en CI para auditoría.
    
4. **Code review obligatoria de tests generados por IA:** un test generado sin entender el dominio se convierte en "test theater" (alta cobertura, baja capacidad de detectar regresiones reales).
    
5. **Integración en CI/CD:** automatiza la ejecución pero introduce gates: tests inestables marcados, ejecución solo en PRs relevantes, paralelización con sharding.
    
6. **Monitoreo y ajuste continuo:** revisa el ROI real de cada herramienta cada 6 meses. El ecosistema cambia rápido y lo que era líder hace un año puede haber sido superado.
    

# 🔟 Limitaciones, Riesgos y Consideraciones Éticas

Esta sección es probablemente la **más importante** para un máster, porque suele faltar en otros materiales y es crítica para uso responsable.

## 1. Coste en tokens en suites grandes

Una suite E2E con 500 tests donde cada self-healing implica 1-3 llamadas a un LLM tipo Claude Sonnet o GPT-4o puede costar entre 10 y 100 USD por **cada ejecución completa**, según prompt size. En CI con varias ejecuciones diarias, esto puede alcanzar **miles de dólares mensuales**, sin garantía de que los tests sean estables.

**Mitigación:** usar self-healing **selector-level (ML clásico)** como primera línea y reservar el LLM solo para casos donde el primero falla.

## 2. No-determinismo y reproducibilidad

LLMs con `temperature > 0` producen tests distintos para el mismo prompt: problema si los tests se versionan en Git.

**Mitigación:** forzar `temperature=0`, fijar seeds donde el proveedor lo permita (algunas APIs no lo garantizan), y nunca permitir que un LLM genere un test que va a CI sin revisión humana de PR.

## 3. GDPR / RGPD al enviar datos a LLMs externos

Enviar logs, payloads o capturas con PII a OpenAI/Anthropic/Google sin acuerdo de tratamiento de datos válido es **violación clara de GDPR** según las Guidance del DSK alemán y del informe del ChatGPT Task Force del EDPB.

**Mitigación:**

- Usar proveedores con **DPA firmado** y región europea.
    
- LLMs locales (Ollama, vLLM) para datos sensibles.
    
- **Redactar antes de enviar** (Tonic Textual y similares).
    

## 4. EU AI Act y testing automatizado

El AI Act entró en vigor el 1 de agosto de 2024 con calendario escalonado:

- **2 de febrero de 2025:** prohibiciones de prácticas inaceptables y obligaciones de **AI literacy** (afecta a empresas que usan IA: deben formar a su personal).
    
- **2 de agosto de 2025:** obligaciones para modelos de propósito general (GPAI) y supervisión por la AI Office.
    
- **2 de agosto de 2026:** obligaciones de sistemas de alto riesgo del Annex III (empleo, crédito, educación, justicia, etc.).
    
- El **Digital Omnibus** propuesto en noviembre 2025 plantea aplazar parte de las obligaciones de alto riesgo hasta diciembre 2027, pero no es prudente asumir el aplazamiento.
    

**¿Afecta a herramientas de testing?**

- **Directamente, muy poco:** testing automatizado de software no entra como sistema de alto riesgo per se.
    
- **Indirectamente, sí:** (a) si la app que tu IA está testeando es de alto riesgo (RRHH, salud, crédito), tus tests forman parte del expediente de calidad y deben documentarse; (b) la obligación de **AI literacy** obliga a formar al equipo en uso responsable de las herramientas de IA aplicadas a testing.
    

**Multas:** hasta **35 M€ o 7% de facturación global** por violar prohibiciones; 15 M€ o 3% por otros incumplimientos.

## 5. Sesgos en tests generados por IA

Los LLMs sobrerrepresentan patrones del training data: tests de happy path en inglés con nombres anglosajones, monedas en USD, formatos de fecha americanos. **En aplicaciones para audiencia hispanohablante esto produce cobertura sesgada.**

**Mitigación:** incluir explícitamente en los prompts el dominio, idioma y locale.

## 6. Mantenimiento del código generado por IA

Tests generados sin entender el dominio se convierten en "test theater": coverage alto pero baja capacidad de detectar regresiones reales. Code review de tests generados por IA debe ser **estricta**, no automática.

## 7. Casos donde la IA NO funciona bien en testing (a 2026)

- **Tests de performance/carga:** requieren modelado de comportamiento concurrente; los LLMs son malos en esto.
    
- **Tests de seguridad** profundos (fuzzing, SAST, DAST): herramientas dedicadas (Semgrep, Snyk, OWASP ZAP) siguen siendo muy superiores.
    
- **Contract testing** entre microservicios: Pact y Specmatic son mucho más fiables.
    
- **Property-based testing** (fast-check, jsverify): conceptualmente diferente, los LLMs no lo sustituyen.
    
- Sistemas con **lógica de negocio compleja, regulada y poco documentada:** el LLM inventa.