import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UsuariosService } from './usuarios.service.js';
import { Usuario } from './models/usuario.model.js';
import { CrearUsuarioInput } from './dto/crear-usuario.input.js';
import { ActualizarUsuarioInput } from './dto/actualizar-usuario.input.js';

/**
 * Expone las operaciones de consulta y mutación de Usuario
 * a través de la API GraphQL, delegando la lógica al UsuariosService.
 */
@Resolver(() => Usuario)
export class UsuariosResolver {
  constructor(private readonly usuariosService: UsuariosService) {}

  /**
   * Consulta la lista completa de usuarios.
   * @returns Arreglo de usuarios registrados.
   */
  @Query(() => [Usuario], { name: 'usuarios' })
  async obtenerTodos(): Promise<Usuario[]> {
    return this.usuariosService.obtenerTodos();
  }

  /**
   * Consulta un usuario específico por su identificador.
   * @param id Identificador del usuario.
   * @returns El usuario encontrado.
   */
  @Query(() => Usuario, { name: 'usuario' })
  async obtenerPorId(@Args('id', { type: () => ID }) id: string): Promise<Usuario> {
    return this.usuariosService.obtenerPorId(id);
  }

  /**
   * Registra un nuevo usuario.
   * @param datos Datos necesarios para crear el usuario.
   * @returns El usuario creado.
   */
  @Mutation(() => Usuario, { name: 'crearUsuario' })
  async crear(@Args('datos') datos: CrearUsuarioInput): Promise<Usuario> {
    return this.usuariosService.crear(datos);
  }

  /**
   * Actualiza los datos de un usuario existente.
   * @param id Identificador del usuario a actualizar.
   * @param cambios Campos a modificar.
   * @returns El usuario actualizado.
   */
  @Mutation(() => Usuario, { name: 'actualizarUsuario' })
  async actualizar(
    @Args('id', { type: () => ID }) id: string,
    @Args('cambios') cambios: ActualizarUsuarioInput,
  ): Promise<Usuario> {
    return this.usuariosService.actualizar(id, cambios);
  }

  /**
   * Elimina un usuario del sistema.
   * @param id Identificador del usuario a eliminar.
   * @returns true si la eliminación fue exitosa.
   */
  @Mutation(() => Boolean, { name: 'eliminarUsuario' })
  async eliminar(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.usuariosService.eliminar(id);
  }
}
