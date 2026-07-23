import { Injectable, OnModuleInit } from '@nestjs/common';
import { join } from 'path';
import { randomUUID } from 'crypto';
import type { Low } from 'lowdb';
import { Tarea } from './models/tarea.model.js';

/**
 * Estructura de datos persistida en el archivo tareas.json.
 */
interface TareasData {
  tareas: Tarea[];
}

/**
 * Repository encargado de leer y escribir los datos de Tarea
 * en el archivo JSON correspondiente, utilizando lowdb como
 * motor de persistencia liviano.
 */
@Injectable()
export class TareasRepository implements OnModuleInit {
  private db!: Low<TareasData>;

  /**
   * Inicializa la conexión con el archivo JSON al arrancar el módulo.
   */
  async onModuleInit(): Promise<void> {
    const { Low } = await import('lowdb');
    const { JSONFile } = await import('lowdb/node');

    const filePath = join(process.cwd(), 'data', 'tareas.json');
    const adapter = new JSONFile<TareasData>(filePath);
    this.db = new Low<TareasData>(adapter, { tareas: [] });

    await this.db.read();
  }

  /**
   * Obtiene todas las tareas registradas.
   * @returns Arreglo con todas las tareas.
   */
  async buscarTodas(): Promise<Tarea[]> {
    await this.db.read();
    return this.db.data.tareas;
  }

  /**
   * Busca una tarea por su identificador único.
   * @param id Identificador de la tarea a buscar.
   * @returns La tarea encontrada, o undefined si no existe.
   */
  async buscarPorId(id: string): Promise<Tarea | undefined> {
    await this.db.read();
    return this.db.data.tareas.find((tarea) => tarea.id === id);
  }

  /**
   * Crea una nueva tarea y la persiste en el archivo JSON.
   * @param datos Datos de la tarea sin incluir el id.
   * @returns La tarea creada, incluyendo su nuevo id.
   */
  async crear(datos: Omit<Tarea, 'id'>): Promise<Tarea> {
    await this.db.read();

    const nuevaTarea: Tarea = {
      id: randomUUID(),
      ...datos,
    };

    this.db.data.tareas.push(nuevaTarea);
    await this.db.write();

    return nuevaTarea;
  }

  /**
   * Actualiza los datos de una tarea existente.
   * @param id Identificador de la tarea a actualizar.
   * @param cambios Campos a modificar.
   * @returns La tarea actualizada, o undefined si no existe.
   */
  async actualizar(id: string, cambios: Partial<Omit<Tarea, 'id'>>): Promise<Tarea | undefined> {
    await this.db.read();

    const indice = this.db.data.tareas.findIndex((tarea) => tarea.id === id);
    if (indice === -1) {
      return undefined;
    }

    this.db.data.tareas[indice] = {
      ...this.db.data.tareas[indice],
      ...cambios,
    };

    await this.db.write();
    return this.db.data.tareas[indice];
  }

  /**
   * Verifica si existe al menos una tarea asignada a un usuario dado.
   * @param usuarioId Identificador del usuario.
   * @returns true si alguna tarea referencia a ese usuario.
   */
  async existeAsignadaAUsuario(usuarioId: string): Promise<boolean> {
    await this.db.read();
    return this.db.data.tareas.some((tarea) => tarea.usuarioId === usuarioId);
  }

  /**
   * Verifica si existe al menos una tarea asociada a un proyecto dado.
   * @param proyectoId Identificador del proyecto.
   * @returns true si alguna tarea referencia a ese proyecto.
   */
  async existeAsociadaAProyecto(proyectoId: string): Promise<boolean> {
    await this.db.read();
    return this.db.data.tareas.some((tarea) => tarea.proyectoId === proyectoId);
  }

  /**
   * Elimina una tarea por su identificador.
   * @param id Identificador de la tarea a eliminar.
   * @returns true si se eliminó correctamente, false si no existía.
   */
  async eliminar(id: string): Promise<boolean> {
    await this.db.read();

    const indiceInicial = this.db.data.tareas.length;
    this.db.data.tareas = this.db.data.tareas.filter((tarea) => tarea.id !== id);

    const seElimino = this.db.data.tareas.length < indiceInicial;
    if (seElimino) {
      await this.db.write();
    }

    return seElimino;
  }
}