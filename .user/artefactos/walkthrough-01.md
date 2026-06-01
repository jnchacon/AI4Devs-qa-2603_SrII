# LTI — Talent Tracking System · Resumen del Proyecto

## ¿Qué es?

**LTI** es un sistema de seguimiento de talento (ATS) para reclutadores. Permite gestionar **candidatos**, **posiciones abiertas** y **procesos de entrevista** mediante un tablero Kanban. Es una aplicación full-stack con despliegue automatizado vía GitHub Actions a AWS EC2.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| **Frontend** | React 18, TypeScript/JS, React Router, React Bootstrap, react-beautiful-dnd |
| **Backend** | Express 4 (TypeScript), Prisma ORM, Multer (subida de archivos) |
| **Base de datos** | PostgreSQL (containerizada con Docker) |
| **Testing** | Jest + ts-jest (backend), Jest + Testing Library (frontend) |
| **CI/CD** | GitHub Actions → AWS EC2 |

---

## Arquitectura del Backend

El backend sigue una **arquitectura por capas** inspirada en DDD:

```mermaid
graph TD
    A["Routes (candidateRoutes, positionRoutes)"] --> B["Presentation (Controllers)"]
    B --> C["Application (Services + Validator)"]
    C --> D["Domain (Models)"]
    C --> E["Prisma Client (PostgreSQL)"]
```

### Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/candidates` | Crear un nuevo candidato (con educación, experiencia, CV) |
| `GET` | `/candidates/:id` | Obtener candidato por ID |
| `PUT` | `/candidates/:id` | Actualizar etapa del candidato |
| `POST` | `/upload` | Subir archivo CV (Multer) |
| `GET` | `/positions` | Listar todas las posiciones |
| `GET` | `/positions/:id/candidates` | Candidatos por posición |
| `GET` | `/positions/:id/interviewflow` | Flujo de entrevistas de una posición |

**Puerto:** `3010`

---

## Modelo de datos (Prisma)

```mermaid
erDiagram
    Candidate ||--o{ Education : tiene
    Candidate ||--o{ WorkExperience : tiene
    Candidate ||--o{ Resume : tiene
    Candidate ||--o{ Application : aplica

    Company ||--o{ Employee : emplea
    Company ||--o{ Position : ofrece

    Position }o--|| InterviewFlow : sigue
    Position ||--o{ Application : recibe

    InterviewFlow ||--o{ InterviewStep : contiene
    InterviewStep }o--|| InterviewType : "es de tipo"

    Application }o--|| InterviewStep : "etapa actual"
    Application ||--o{ Interview : genera

    Interview }o--|| InterviewStep : "en paso"
    Interview }o--|| Employee : "realizada por"
```

**Entidades clave:**
- **Candidate** — Datos personales, educación, experiencia laboral, CVs
- **Position** — Oferta de empleo de una Company, con salario, tipo de empleo, requisitos
- **Application** — Vincula un Candidate a una Position y rastrea en qué InterviewStep se encuentra
- **InterviewFlow / InterviewStep / InterviewType** — Define los pasos del proceso de selección (screening, técnica, manager)
- **Interview** — Registro de cada entrevista realizada, con score, resultado y notas

---

## Frontend

### Rutas

| Ruta | Componente | Función |
|---|---|---|
| `/` | [RecruiterDashboard.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/RecruiterDashboard.js) | Dashboard principal con acceso a candidatos y posiciones |
| `/add-candidate` | [AddCandidateForm.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/AddCandidateForm.js) | Formulario para crear candidatos con educación, experiencia y CV |
| `/positions` | [Positions.tsx](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/Positions.tsx) | Listado de posiciones abiertas |
| `/positions/:id` | [PositionDetails.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/PositionDetails.js) | Vista Kanban de candidatos por etapa de entrevista |

### Componentes adicionales
- [CandidateCard.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/CandidateCard.js) — Tarjeta draggable de candidato en el Kanban
- [StageColumn.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/StageColumn.js) — Columna de etapa en el Kanban
- [FileUploader.js](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/frontend/src/components/FileUploader.js) — Componente para subir CVs

**Puerto:** `3000`

---

## Configuración del entorno

### Variables de entorno

Ambos ficheros [.env (raíz)](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/.env) y [.env (backend)](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/backend/.env) contienen:

```
DB_USER=LTIdbUser
DB_PASSWORD=D1ymf8wyQEGthFR1E9xhCq
DB_NAME=LTIdb
DB_PORT=5432
DATABASE_URL="postgresql://${DB_USER}:${DB_PASSWORD}@localhost:${DB_PORT}/${DB_NAME}"
```

### Flujo de arranque

1. `docker-compose up -d` → levanta PostgreSQL
2. `cd backend && npm install` → instalar deps backend
3. `npx prisma generate && npx prisma migrate dev` → crear esquema BD
4. `ts-node prisma/seed.ts` → poblar con datos de ejemplo
5. `npm run dev` → arranca backend en modo desarrollo (puerto 3010)
6. `cd frontend && npm install && npm start` → arranca frontend (puerto 3000)

---

## Datos de ejemplo (seed)

El [seed.ts](file:///home/jnchacon/Dev/AI4Devs-qa-2603_SrII/backend/prisma/seed.ts) crea:
- **1 empresa**: LTI
- **2 posiciones**: Senior Full-Stack Engineer, Data Scientist
- **3 candidatos**: John Doe, Jane Smith, Carlos García
- **2 empleados** entrevistadores: Alice Johnson, Bob Miller
- **3 tipos de entrevista**: HR, Technical, Hiring Manager
- **3 pasos** de entrevista en un flujo estándar
- **4 aplicaciones** con **3 entrevistas** realizadas
