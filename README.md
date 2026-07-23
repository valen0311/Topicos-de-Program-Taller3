# Sistema de Gestión de Tareas — API GraphQL

Servidor desarrollado en **NestJS** que expone una API **GraphQL** para la gestión de tareas dentro de proyectos de desarrollo de software. Implementa un CRUD completo de `Tarea`, `Usuario` y `Proyecto`, con persistencia en archivos JSON, validación de datos, manejo de errores y logging mediante Programación Orientada a Aspectos (AOP).

## Tecnologías utilizadas

- **NestJS** 11
- **GraphQL** (code-first) con **Apollo Server** v5
- **lowdb** v7 — persistencia en archivos JSON
- **class-validator** / **class-transformer** — validación de datos
- **TypeScript** 5.9

## Instalación

```bash
git clone https://github.com/valen0311/Topicos-de-Program-Taller3.git
cd Topicos-de-Program-Taller3
npm install
```

## Ejecución

```bash
npm run start:dev
```

El servidor levanta por defecto en `http://localhost:3000/graphql`.

## Estructura del proyecto

```
src/
  common/
    filters/          # Exception Filter (manejo de errores GraphQL)
    interceptors/      # Logging Interceptor
  usuarios/
    dto/               # Inputs de creación/actualización
    models/            # ObjectType de Usuario
    usuarios.module.ts
    usuarios.repository.ts
    usuarios.service.ts
    usuarios.resolver.ts
  proyectos/           # Misma estructura que usuarios/
  tareas/
    dto/
    enums/             # EstadoTarea
    models/
    tareas.module.ts
    tareas.repository.ts
    tareas.service.ts
    tareas.resolver.ts
data/
  usuarios.json
  proyectos.json
  tareas.json
```

## Modelo de datos

### Tarea

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | ID | Identificador único (UUID) |
| `titulo` | String | Título de la tarea |
| `descripcion` | String | Descripción detallada |
| `estado` | EstadoTarea | `BACKLOG`, `POR_HACER`, `EN_PROGRESO`, `COMPLETADA` |
| `etiquetas` | [String] | Arreglo dinámico de etiquetas |
| `fechaCreacion` | Date | Fecha de creación (autogenerada) |
| `usuarioId` | ID | Referencia al usuario asignado |
| `proyectoId` | ID | Referencia al proyecto |
| `usuarioAsignado` | Usuario | Resuelto vía field resolver |
| `proyecto` | Proyecto | Resuelto vía field resolver |

## Ejemplos de uso

### Crear un usuario

```graphql
mutation {
  crearUsuario(datos: { nombre: "Valentina", correo: "valentina@example.com" }) {
    id
    nombre
    correo
  }
}
```

### Crear un proyecto

```graphql
mutation {
  crearProyecto(datos: { nombre: "Dream Legacy", descripcion: "Sistema de gestión" }) {
    id
    nombre
  }
}
```

### Crear una tarea

```graphql
mutation {
  crearTarea(datos: {
    titulo: "Implementar login"
    descripcion: "Crear pantalla de autenticación"
    usuarioId: "<id-de-usuario>"
    proyectoId: "<id-de-proyecto>"
  }) {
    id
    titulo
    estado
    fechaCreacion
  }
}
```

### Consultar todas las tareas

```graphql
query {
  tareas {
    id
    titulo
    estado
  }
}
```

### Consultar una tarea con sus relaciones

```graphql
query {
  tarea(id: "<id-de-tarea>") {
    titulo
    estado
    usuarioAsignado {
      nombre
      correo
    }
    proyecto {
      nombre
      descripcion
    }
  }
}
```

### Actualizar título y/o descripción

```graphql
mutation {
  actualizarTarea(id: "<id-de-tarea>", cambios: { titulo: "Nuevo título" }) {
    id
    titulo
  }
}
```

### Cambiar el estado de una tarea

```graphql
mutation {
  cambiarEstadoTarea(id: "<id-de-tarea>", estado: EN_PROGRESO) {
    id
    estado
  }
}
```

### Actualizar etiquetas

```graphql
mutation {
  actualizarEtiquetasTarea(id: "<id-de-tarea>", etiquetas: ["backend", "urgente"]) {
    id
    etiquetas
  }
}
```

### Reasignar usuario responsable

```graphql
mutation {
  asignarUsuarioTarea(id: "<id-de-tarea>", usuarioId: "<id-de-usuario>") {
    id
    usuarioAsignado {
      nombre
    }
  }
}
```

### Eliminar una tarea

```graphql
mutation {
  eliminarTarea(id: "<id-de-tarea>")
}
```

Las entidades `Usuario` y `Proyecto` exponen el mismo conjunto de operaciones CRUD (`crearUsuario`/`crearProyecto`, `usuarios`/`proyectos`, `usuario`/`proyecto`, `actualizarUsuario`/`actualizarProyecto`, `eliminarUsuario`/`eliminarProyecto`).

## Arquitectura y AOP

El proyecto aplica Programación Orientada a Aspectos mediante los mecanismos nativos de NestJS:

- **Pipes** (`ValidationPipe` global): valida automáticamente todos los DTOs de entrada según las reglas declaradas con `class-validator`.
- **Interceptors** (`LoggingInterceptor`): registra cada operación GraphQL ejecutada junto con su tiempo de respuesta.
- **Filters** (`GraphQLExceptionFilter`): traduce las excepciones HTTP de NestJS a códigos de error GraphQL específicos (`NOT_FOUND`, `BAD_REQUEST`, etc.) y los registra en el log.

Estos tres componentes se aplican globalmente desde `main.ts`, separando las incumbencias transversales (validación, logging, manejo de errores) de la lógica de negocio de cada módulo.

## Persistencia

Los datos se almacenan en archivos JSON independientes por entidad (`data/usuarios.json`, `data/proyectos.json`, `data/tareas.json`), gestionados mediante **lowdb**. Las relaciones entre entidades (`Tarea` → `Usuario`, `Tarea` → `Proyecto`) se modelan por identificador (`usuarioId`, `proyectoId`) y se resuelven bajo demanda mediante field resolvers de GraphQL (`@ResolveField()`), evitando duplicación de datos.

## Flujo de ramas (GitFlow)

- `main`: rama estable, contiene el código evaluable (sincronizada con `develop`).
- `develop`: rama de integración.
- `feature/*`: una rama por unidad funcional (setup, modelos de dominio, CRUD de cada entidad, AOP).

## Autor

Valentina — Taller 3, Tópicos de Programación.
