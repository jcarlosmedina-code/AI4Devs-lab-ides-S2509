# Prompts Utilizados - LTI Talent Tracking System

## Ticket 1: Base de Datos (Prisma)
**Prompt:**
Actúa como un experto en Bases de Datos y Prisma. Necesito agregar un nuevo modelo llamado `Candidate` al archivo schema.prisma con los campos: id, firstName, lastName, email (único), phone, address, education, workExperience, cvFilePath, createdAt y updatedAt. Dame el código del modelo.

## Ticket 2: Backend (API)
**Prompt:**
Actúa como un Desarrollador Backend experto en Node.js, Express y Prisma. Implementa la lógica para crear un candidato.
Genera el código para:
1. `src/controllers/candidate.controller.ts`: Exporta `createCandidate`, valida datos, verifica email duplicado y guarda con Prisma.
2. `src/routes/candidate.routes.ts`: Define la ruta POST '/' conectada al controlador.
3. `src/index.ts`: Muestra cómo importar y usar las rutas bajo '/api/candidates'.

## Ticket 3: Frontend (React Form)
**Prompt:**
Actúa como un experto en React y TailwindCSS. Crea un componente `AddCandidateForm` con campos para nombre, email, teléfono, dirección, educación, experiencia y CV (file). Al hacer submit, debe hacer POST a `/api/candidates`, manejar estados de carga/éxito/error y validar el email.