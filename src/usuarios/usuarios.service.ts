import { ConflictException, forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { UsuariosRepository } from './usuarios.repository.js';
import { Usuario } from './models/usuario.model.js';
import { CrearUsuarioInput } from './dto/crear-usuario.input.js';
import { ActualizarUsuarioInput } from './dto/actualizar-usuario.input.js';
import { TareasService } from '../tareas/tareas.service.js';

/**
 * Contiene la lógica de negocio relacionada con la gestión de usuarios.
 * Delega la persistencia de datos al UsuariosRepository. Depende de
 * TareasService (mediante forwardRef, por la dependencia circular entre
 * módulos) para verificar integridad referencial antes de eliminar.
 */
@Injectable()
export class UsuariosService {
  constructor(
    private readonly usuariosRepository: UsuariosRepository,
    @Inject(forwardRef(() => TareasService))
    private readonly tareasService: TareasService,
  ) {}

  /**
   * Obtiene la lista completa de usuarios registrados.
   * @returns Arreglo de usuarios.
   */
  async obtenerTodos(): Promise<Usuario[]> {
    return this.usuariosRepository.buscarTodos();
  }

  /**
   * Obtiene un usuario específico por su identificador.
   * @param id Identificador del usuario.
   * @returns El usuario encontrado.
   * @throws NotFoundException si el usuario no existe.
   */
  async obtenerPorId(id: string): Promise<Usuario> {
    const usuario = await this.usuariosRepository.buscarPorId(id);

    if (!usuario) {
      throw new NotFoundException(`No se encontró el usuario con id ${id}`);
    }

    return usuario;
  }

  /**
   * Registra un nuevo usuario en el sistema.
   * @param datos Datos necesarios para crear el usuario.
   * @returns El usuario creado.
   */
  async crear(datos: CrearUsuarioInput): Promise<Usuario> {
    return this.usuariosRepository.crear(datos);
  }

  /**
   * Actualiza los datos de un usuario existente.
   * @param id Identificador del usuario a actualizar.
   * @param cambios Campos a modificar.
   * @returns El usuario actualizado.
   * @throws NotFoundException si el usuario no existe.
   */
  async actualizar(id: string, cambios: ActualizarUsuarioInput): Promise<Usuario> {
    const usuarioActualizado = await this.usuariosRepository.actualizar(id, cambios);

    if (!usuarioActualizado) {
      throw new NotFoundException(`No se encontró el usuario con id ${id}`);
    }

    return usuarioActualizado;
  }

  /**
   * Elimina un usuario del sistema, siempre que no tenga tareas
   * asignadas actualmente.
   * @param id Identificador del usuario a eliminar.
   * @returns true si la eliminación fue exitosa.
   * @throws NotFoundException si el usuario no existe.
   * @throws ConflictException si el usuario tiene tareas asignadas.
   */
  async eliminar(id: string): Promise<boolean> {
    await this.obtenerPorId(id);

    const tieneTareasAsignadas = await this.tareasService.existeTareaAsignadaAUsuario(id);
    if (tieneTareasAsignadas) {
      throw new ConflictException(
        `No se puede eliminar el usuario con id ${id} porque tiene tareas asignadas`,
      );
    }

    return this.usuariosRepository.eliminar(id);
  }
}