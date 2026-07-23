import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppResolver } from './app.resolver';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { ProyectosModule } from './proyectos/proyectos.module.js';
import { TareasModule } from './tareas/tareas.module.js';

/**
 * Módulo raíz de la aplicación. Registra el `GraphQLModule` en modo
 * code-first con `ApolloDriver` (genera `schema.gql` automáticamente
 * a partir de los decoradores del dominio) e importa los módulos de
 * Usuario, Proyecto y Tarea que componen la API.
 */
@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      csrfPrevention: false,
    }),
    UsuariosModule,
    ProyectosModule,
    TareasModule,
  ],
  controllers: [AppController],
  providers: [AppService, AppResolver],
})
export class AppModule {}