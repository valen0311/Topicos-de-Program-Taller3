import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { TareasRepository } from './tareas.repository.js';
import { Tarea } from './models/tarea.model.js';
import { EstadoTarea } from './enums/estado-tarea.enum.js';
import { CrearTareaInput } from './dto/crear-tarea.input.js';
import { ActualizarTareaInput } from './dto/actualizar-tarea.input.js';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { ProyectosService } from '../proyectos/proyectos.service.js';

/**
 * Contiene la lógica de negocio relacionada con la gestión de tareas.
 * Delega la persistencia de datos al TareasRepository, y valida la
 * existencia de usuarios y proyectos referenciados a través de sus
 * respectivos services. Usa forwardRef para inyectar UsuariosService
 * y ProyectosService porque ambos, a su vez, dependen de TareasService
 * para verificar integridad referencial antes de eliminar.
 */
@Injectable()
export class TareasService {
  constructor(
    private readonly tareasRepository: TareasRepository,
    @Inject(forwardRef(() => UsuariosService))
    private readonly usuariosService: UsuariosService,
    @Inject(forwardRef(() => ProyectosService))
    private readonly proyectosService: ProyectosService,
  ) {}

  /**
   * Obtiene la lista completa de tareas registradas.
   * @returns Arreglo de tareas.
   */
  async obtenerTodas(): Promise<Tarea[]> {
    return this.tareasRepository.buscarTodas();
  }

  /**
   * Obtiene una tarea específica por su identificador.
   * @param id Identificador de la tarea.
   * @returns La tarea encontrada.
   * @throws NotFoundException si la tarea no existe.
   */
  async obtenerPorId(id: string): Promise<Tarea> {
    const tarea = await this.tareasRepository.buscarPorId(id);

    if (!tarea) {
      throw new NotFoundException(`No se encontró la tarea con id ${id}`);
    }

    return tarea;
  }

  /**
   * Registra una nueva tarea, validando previamente que el usuario
   * y el proyecto referenciados existan. Si no se especifica estado,
   * se asigna BACKLOG por defecto; si no se especifican etiquetas,
   * se inicializa con un arreglo vacío.
   * @param datos Datos necesarios para crear la tarea.
   * @returns La tarea creada.
   * @throws NotFoundException si el usuario o el proyecto no existen.
   */
  async crear(datos: CrearTareaInput): Promise<Tarea> {
    await this.usuariosService.obtenerPorId(datos.usuarioId);
    await this.proyectosService.obtenerPorId(datos.proyectoId);

    const nuevaTarea: Omit<Tarea, 'id'> = {
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      estado: datos.estado ?? EstadoTarea.BACKLOG,
      etiquetas: datos.etiquetas ?? [],
      fechaCreacion: new Date(),
      usuarioId: datos.usuarioId,
      proyectoId: datos.proyectoId,
    };

    return this.tareasRepository.crear(nuevaTarea);
  }

  /**
   * Actualiza el título y/o descripción de una tarea existente.
   * @param id Identificador de la tarea a actualizar.
   * @param cambios Campos a modificar.
   * @returns La tarea actualizada.
   * @throws NotFoundException si la tarea no existe.
   */
  async actualizar(id: string, cambios: ActualizarTareaInput): Promise<Tarea> {
    return this.aplicarCambiosYRetornar(id, cambios);
  }

  /**
   * Cambia el estado de una tarea dentro del flujo de trabajo.
   * @param id Identificador de la tarea.
   * @param estado Nuevo estado de la tarea.
   * @returns La tarea actualizada.
   * @throws NotFoundException si la tarea no existe.
   */
  async cambiarEstado(id: string, estado: EstadoTarea): Promise<Tarea> {
    return this.aplicarCambiosYRetornar(id, { estado });
  }

  /**
   * Reemplaza el conjunto de etiquetas de una tarea.
   * @param id Identificador de la tarea.
   * @param etiquetas Nuevo arreglo de etiquetas.
   * @returns La tarea actualizada.
   * @throws NotFoundException si la tarea no existe.
   */
  async actualizarEtiquetas(id: string, etiquetas: string[]): Promise<Tarea> {
    return this.aplicarCambiosYRetornar(id, { etiquetas });
  }

  /**
   * Reasigna el usuario responsable de una tarea, validando
   * previamente que el nuevo usuario exista.
   * @param id Identificador de la tarea.
   * @param usuarioId Identificador del nuevo usuario asignado.
   * @returns La tarea actualizada.
   * @throws NotFoundException si la tarea o el usuario no existen.
   */
  async asignarUsuario(id: string, usuarioId: string): Promise<Tarea> {
    await this.usuariosService.obtenerPorId(usuarioId);
    return this.aplicarCambiosYRetornar(id, { usuarioId });
  }

  /**
   * Indica si existe alguna tarea asignada a un usuario dado. Lo usa
   * UsuariosService para impedir eliminar usuarios con tareas activas.
   * @param usuarioId Identificador del usuario.
   * @returns true si el usuario tiene al menos una tarea asignada.
   */
  async existeTareaAsignadaAUsuario(usuarioId: string): Promise<boolean> {
    return this.tareasRepository.existeAsignadaAUsuario(usuarioId);
  }

  /**
   * Indica si existe alguna tarea asociada a un proyecto dado. Lo usa
   * ProyectosService para impedir eliminar proyectos con tareas activas.
   * @param proyectoId Identificador del proyecto.
   * @returns true si el proyecto tiene al menos una tarea asociada.
   */
  async existeTareaAsociadaAProyecto(proyectoId: string): Promise<boolean> {
    return this.tareasRepository.existeAsociadaAProyecto(proyectoId);
  }

  /**
   * Elimina una tarea del sistema.
   * @param id Identificador de la tarea a eliminar.
   * @returns true si la eliminación fue exitosa.
   * @throws NotFoundException si la tarea no existe.
   */
  async eliminar(id: string): Promise<boolean> {
    const seElimino = await this.tareasRepository.eliminar(id);

    if (!seElimino) {
      throw new NotFoundException(`No se encontró la tarea con id ${id}`);
    }

    return seElimino;
  }

  /**
   * Método auxiliar privado que centraliza la aplicación de cambios
   * parciales sobre una tarea, evitando duplicar la verificación de
   * existencia en cada método de actualización específico.
   * @param id Identificador de la tarea a actualizar.
   * @param cambios Campos parciales a modificar.
   * @returns La tarea actualizada.
   * @throws NotFoundException si la tarea no existe.
   */
  private async aplicarCambiosYRetornar(
    id: string,
    cambios: Partial<Omit<Tarea, 'id'>>,
  ): Promise<Tarea> {
    const tareaActualizada = await this.tareasRepository.actualizar(id, cambios);

    if (!tareaActualizada) {
      throw new NotFoundException(`No se encontró la tarea con id ${id}`);
    }

    return tareaActualizada;
  }
}