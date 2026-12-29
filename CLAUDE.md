# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

**Next.js 16.4 con cambios incompatibles**: antes de escribir código de Next.js, lee la guía correspondiente en `node_modules/next/dist/docs/`. `next.config.ts` activa `cacheComponents`, `partialPrefetching` y `typedRoutes`. Por eso, los datos dinámicos (sesión, `searchParams`, lecturas de BD) deben renderizarse dentro de un `<Suspense>`. Las páginas existentes lo resuelven con un componente async `*PageContent` envuelto por la página exportada por defecto.

## Comandos

El gestor de paquetes es **pnpm**.

- `pnpm dev`: servidor de desarrollo (Turbopack)
- `pnpm build`: build de producción (también hace la verificación de tipos)
- `pnpm lint`: ESLint (next core-web-vitals + typescript)
- `pnpm db:seed`: crea el usuario administrador inicial (`src/scripts/seed-admin.ts`, carga `.env`)
- Drizzle no tiene scripts en `package.json`; usa la CLI directamente: `pnpm drizzle-kit generate` / `pnpm drizzle-kit migrate` / `pnpm drizzle-kit push`. El esquema está en `src/db/schema/` y las migraciones se generan en `drizzle/`.

No hay suite de tests.

Variables de entorno requeridas (`.env`): `DATABASE_URL` (Postgres en Neon), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_NAME`, `EMAIL_TO`, `UPLOADTHING_TOKEN`.

## Arquitectura

Aplicación interna para gestionar servicios de campo. Maneja **clientes** y sus **sitios** (sucursales), **servicios** asignados a ingenieros con evidencias (documentos e imágenes), un flujo de **revisión** del supervisor y la gestión de **usuarios** por invitación por correo. La interfaz y los mensajes están en español.

### Estructura

- `app/`: solo rutas. Las páginas son delgadas y llaman a servicios y componentes de cada feature. Todas las páginas autenticadas están bajo `app/dashboard/`, cuyo layout llama a `requireAuth()` y renderiza el sidebar. Los nombres de las rutas están en español (`clientes`, `servicios`, `revision`, ...).
- `src/features/<feature>/`: módulos verticales (`auth`, `clients`, `services`, `user`, `email`), cada uno con `actions/`, `services/`, `components/`, `schema(s)/` y `types/`.
- `src/shared/`: código compartido entre features:
  - `components/ui`: componentes shadcn con estilo "base-nova", construidos sobre `@base-ui/react`
  - primitivas de formularios, tablas y modales
  - un store de zustand
  - listas estáticas de opciones en `shared/db/` (estados, roles, meses)
- `src/db/`: esquema de Drizzle (`schema/*`, reexportado por `src/db/index.ts`) y sus relaciones. El cliente de BD se exporta como `db` desde `src/index.ts` (drizzle `neon-http`). Impórtalo con `import { db } from "@/src"`.
- El alias `@/*` apunta a la raíz del repo, así que los imports se ven como `@/src/features/...`.

### Flujo de una petición (por feature)

`Server Action ('use server', actions/*Action.ts)` → clase singleton `XService` (`services/*Service.ts`) → clase `XRepository` que implementa el tipo `IXRepository` (`services/*Repository.ts`, la única capa que usa Drizzle).

- Las actions llaman a `requireAuth()` y pasan `user.role` al servicio. Devuelven objetos `{ success, message, ...datos }` en lugar de lanzar errores.
- Los servicios devuelven la misma forma y envuelven las llamadas al repositorio en try/catch. Los componentes cliente muestran `message` con `react-hot-toast`.
- Los server components pueden llamar a los servicios directamente (por ejemplo, `clientService.getAllClients()` en una página).
- La validación usa esquemas Zod v4 (`schema/`). Se comparten entre react-hook-form (`@hookform/resolvers`) en el cliente y `safeParse` en los servicios.
- Después de una mutación, los datos se refrescan de una de dos formas: con `revalidatePath` en la action, o con `router.refresh()` en el componente cliente que la llamó.
- "Eliminar" siempre es un borrado lógico. Clientes, sitios, usuarios y servicios tienen flags de estado/`isActive` y sus actions `recover*` correspondientes.

### Autenticación y roles

- Se usa better-auth con el adaptador de Drizzle y email/contraseña (`src/lib/auth.ts`).
  - El usuario tiene dos campos extra: `role` (`admin | supervisor | ingeniero`, por defecto `ingeniero`) e `isActive`.
  - SDK del cliente: `src/lib/auth-client.ts`. Handler de la API: `app/api/auth/[...all]/route.ts`.
- Hay dos helpers de sesión casi duplicados. Ambos exportan `getSession`, `requireAuth` y `requireRole`:
  - `src/lib/session.ts`: el que usan las actions y páginas
  - `src/features/auth/lib/session.ts`: además exporta el tipo `Role`, `requireAdmin` y `requireSupervisorOrAdmin`
- La autorización se hace a mano, con chequeos de rol dentro de actions y servicios, y las reglas cambian según la entidad:
  - solo el admin crea y edita clientes
  - solo el supervisor gestiona sitios y crea, edita, elimina y revisa servicios
  - solo el ingeniero sube evidencias; cada servicio tiene un ingeniero asignado en `services.idc`

  Revisa el método del servicio antes de cambiar quién puede hacer qué.
- `src/shared/middleware/middlewareAuth.ts` existe pero no está conectado, porque no hay `proxy.ts` ni `middleware.ts`. La protección de rutas depende del layout del dashboard y de las llamadas a `requireAuth`. Además, ese archivo redirige a `/login`, que no existe; la ruta real es `/auth/login`.
- Alta de usuarios por invitación:
  1. Un admin crea una invitación (tabla `invitations`).
  2. Resend envía el correo (`src/lib/email.ts`, plantilla `src/shared/components/email/EmailTemplate.tsx`).
  3. El usuario define su contraseña desde `app/auth/accept-invitation` o `app/auth/register/[token]`.

### Dominio de servicios

- `services.status` es un enum de Postgres que define el flujo: `asignado → aceptado → en_transito → en_sitio → pendiente → en_revision → correccion → finalizado` (o `cancelado`).
  - El ingeniero avanza el estado y envía evidencias.
  - El supervisor revisa en `/dashboard/revision` y cierra el servicio o lo devuelve a corrección.
- Las evidencias se guardan en dos tablas:
  - Las de texto o documento van en `service_evidences`.
  - Las imágenes se suben con UploadThing (`app/api/uploadthing/core.ts`, ruta `imageUploader`, máximo 10 archivos de 4MB) y sus URLs se guardan en `evidences_images`.

  Solo se permiten imágenes remotas del host de UploadThing configurado en `next.config.ts`.
- El dashboard filtra por mes y año mediante `searchParams`, con los helpers de `src/features/services/helper/`.

### Convenciones de UI

- Las confirmaciones de borrado usan el modal global:
  - Llama a `useModalStore().setOpen('modalDeleteX', data)`; `ModalToRender` asocia cada tipo con su componente de modal.
  - Para agregar un modal nuevo, extiende `ModalType` y `modalObject`.
- Las tablas usan `@tanstack/react-table` a través de `src/shared/components/table/TableComponent.tsx`.
- Tailwind v4 se carga con `@tailwindcss/turbopack`. Los estilos globales y los tokens del tema están en `app/globals.css`.
