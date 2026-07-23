import { Args, ID, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { TareasService } from './tareas.service.js';
import { Tarea } from './models/tarea.model.js';
import { EstadoTarea } from './enums/estado-tarea.enum.js';
import { CrearTareaInput } from './dto/crear-tarea.input.js';
import { ActualizarTareaInput } from './dto/actualizar-tarea.input.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { ProyectosService } from '../proyectos/proyectos.service.js';
import { Usuario } from '../usuarios/models/usuario.model.js';
import { Proyecto } from '../proyectos/models/proyecto.model.js';

/**
 * Expone las operaciones de consulta y mutación de Tarea a través
 * de la API GraphQL, incluyendo la resolución de sus relaciones
 * con Usuario y Proyecto mediante field resolvers.
 */
@Resolver(() => Tarea)
export class TareasResolver {
  constructor(
    private readonly tareasService: TareasService,
    private readonly usuariosService: UsuariosService,
    private readonly proyectosService: ProyectosService,
  ) {}

  /**
   * Consulta la lista completa de tareas.
   * @returns Arreglo de tareas registradas.
   */
  @Query(() => [Tarea], { name: 'tareas' })
  async obtenerTodas(): Promise<Tarea[]> {
    return this.tareasService.obtenerTodas();
  }

  /**
   * Consulta una tarea específica por su identificador.
   * @param id Identificador de la tarea.
   * @returns La tarea encontrada.
   */
  @Query(() => Tarea, { name: 'tarea' })
  async obtenerPorId(@Args('id', { type: () => ID }) id: string): Promise<Tarea> {
    return this.tareasService.obtenerPorId(id);
  }

  /**
   * Registra una nueva tarea.
   * @param datos Datos necesarios para crear la tarea.
   * @returns La tarea creada.
   */
  @Mutation(() => Tarea, { name: 'crearTarea' })
  async crear(@Args('datos') datos: CrearTareaInput): Promise<Tarea> {
    return this.tareasService.crear(datos);
  }

  /**
   * Actualiza el título y/o descripción de una tarea.
   * @param id Identificador de la tarea.
   * @param cambios Campos a modificar.
   * @returns La tarea actualizada.
   */
  @Mutation(() => Tarea, { name: 'actualizarTarea' })
  async actualizar(
    @Args('id', { type: () => ID }) id: string,
    @Args('cambios') cambios: ActualizarTareaInput,
  ): Promise<Tarea> {
    return this.tareasService.actualizar(id, cambios);
  }

  /**
   * Cambia el estado de una tarea dentro del flujo de trabajo.
   * @param id Identificador de la tarea.
   * @param estado Nuevo estado.
   * @returns La tarea actualizada.
   */
  @Mutation(() => Tarea, { name: 'cambiarEstadoTarea' })
  async cambiarEstado(
    @Args('id', { type: () => ID }) id: string,
    @Args('estado', { type: () => EstadoTarea }) estado: EstadoTarea,
  ): Promise<Tarea> {
    return this.tareasService.cambiarEstado(id, estado);
  }

  /**
   * Reemplaza el conjunto de etiquetas de una tarea.
   * @param id Identificador de la tarea.
   * @param etiquetas Nuevo arreglo de etiquetas.
   * @returns La tarea actualizada.
   */
  @Mutation(() => Tarea, { name: 'actualizarEtiquetasTarea' })
  async actualizarEtiquetas(
    @Args('id', { type: () => ID }) id: string,
    @Args('etiquetas', { type: () => [String] }) etiquetas: string[],
  ): Promise<Tarea> {
    return this.tareasService.actualizarEtiquetas(id, etiquetas);
  }

  /**
   * Reasigna el usuario responsable de una tarea.
   * @param id Identificador de la tarea.
   * @param usuarioId Identificador del nuevo usuario asignado.
   * @returns La tarea actualizada.
   */
  @Mutation(() => Tarea, { name: 'asignarUsuarioTarea' })
  async asignarUsuario(
    @Args('id', { type: () => ID }) id: string,
    @Args('usuarioId', { type: () => ID }) usuarioId: string,
  ): Promise<Tarea> {
    return this.tareasService.asignarUsuario(id, usuarioId);
  }

  /**
   * Elimina una tarea del sistema.
   * @param id Identificador de la tarea a eliminar.
   * @returns true si la eliminación fue exitosa.
   */
  @Mutation(() => Boolean, { name: 'eliminarTarea' })
  async eliminar(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.tareasService.eliminar(id);
  }

  /**
   * Resuelve el usuario asignado a la tarea a partir de su usuarioId.
   * Se ejecuta únicamente cuando el cliente solicita el campo
   * "usuarioAsignado" en la consulta GraphQL.
   * @param tarea La tarea padre sobre la que se resuelve el campo.
   * @returns El usuario asignado a la tarea.
   */
  @ResolveField('usuarioAsignado', () => Usuario)
  async resolverUsuarioAsignado(@Parent() tarea: Tarea): Promise<Usuario> {
    return this.usuariosService.obtenerPorId(tarea.usuarioId);
  }

  /**
   * Resuelve el proyecto al que pertenece la tarea a partir de su
   * proyectoId. Se ejecuta únicamente cuando el cliente solicita
   * el campo "proyecto" en la consulta GraphQL.
   * @param tarea La tarea padre sobre la que se resuelve el campo.
   * @returns El proyecto al que pertenece la tarea.
   */
  @ResolveField('proyecto', () => Proyecto)
  async resolverProyecto(@Parent() tarea: Tarea): Promise<Proyecto> {
    return this.proyectosService.obtenerPorId(tarea.proyectoId);
  }
}