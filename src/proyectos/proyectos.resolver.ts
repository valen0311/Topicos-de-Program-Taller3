import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ProyectosService } from './proyectos.service.js';
import { Proyecto } from './models/proyecto.model.js';
import { CrearProyectoInput } from './dto/crear-proyecto.input.js';
import { ActualizarProyectoInput } from './dto/actualizar-proyecto.input.js';

/**
 * Expone las operaciones de consulta y mutación de Proyecto
 * a través de la API GraphQL, delegando la lógica al ProyectosService.
 */
@Resolver(() => Proyecto)
export class ProyectosResolver {
  constructor(private readonly proyectosService: ProyectosService) {}

  /**
   * Consulta la lista completa de proyectos.
   * @returns Arreglo de proyectos registrados.
   */
  @Query(() => [Proyecto], { name: 'proyectos' })
  async obtenerTodos(): Promise<Proyecto[]> {
    return this.proyectosService.obtenerTodos();
  }

  /**
   * Consulta un proyecto específico por su identificador.
   * @param id Identificador del proyecto.
   * @returns El proyecto encontrado.
   */
  @Query(() => Proyecto, { name: 'proyecto' })
  async obtenerPorId(@Args('id', { type: () => ID }) id: string): Promise<Proyecto> {
    return this.proyectosService.obtenerPorId(id);
  }

  /**
   * Registra un nuevo proyecto.
   * @param datos Datos necesarios para crear el proyecto.
   * @returns El proyecto creado.
   */
  @Mutation(() => Proyecto, { name: 'crearProyecto' })
  async crear(@Args('datos') datos: CrearProyectoInput): Promise<Proyecto> {
    return this.proyectosService.crear(datos);
  }

  /**
   * Actualiza los datos de un proyecto existente.
   * @param id Identificador del proyecto a actualizar.
   * @param cambios Campos a modificar.
   * @returns El proyecto actualizado.
   */
  @Mutation(() => Proyecto, { name: 'actualizarProyecto' })
  async actualizar(
    @Args('id', { type: () => ID }) id: string,
    @Args('cambios') cambios: ActualizarProyectoInput,
  ): Promise<Proyecto> {
    return this.proyectosService.actualizar(id, cambios);
  }

  /**
   * Elimina un proyecto del sistema.
   * @param id Identificador del proyecto a eliminar.
   * @returns true si la eliminación fue exitosa.
   */
  @Mutation(() => Boolean, { name: 'eliminarProyecto' })
  async eliminar(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.proyectosService.eliminar(id);
  }
}