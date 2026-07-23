import { Injectable, OnModuleInit } from '@nestjs/common';
import { join } from 'path';
import { randomUUID } from 'crypto';
import type { Low } from 'lowdb';
import { Proyecto } from './models/proyecto.model.js';

/**
 * Estructura de datos persistida en el archivo proyectos.json.
 */
interface ProyectosData {
  proyectos: Proyecto[];
}

/**
 * Repository encargado de leer y escribir los datos de Proyecto
 * en el archivo JSON correspondiente, utilizando lowdb como
 * motor de persistencia liviano.
 */
@Injectable()
export class ProyectosRepository implements OnModuleInit {
  private db!: Low<ProyectosData>;

  /**
   * Inicializa la conexión con el archivo JSON al arrancar el módulo.
   */
  async onModuleInit(): Promise<void> {
    const { Low } = await import('lowdb');
    const { JSONFile } = await import('lowdb/node');

    const filePath = join(process.cwd(), 'data', 'proyectos.json');
    const adapter = new JSONFile<ProyectosData>(filePath);
    this.db = new Low<ProyectosData>(adapter, { proyectos: [] });

    await this.db.read();
  }

  /**
   * Obtiene todos los proyectos registrados.
   * @returns Arreglo con todos los proyectos.
   */
  async buscarTodos(): Promise<Proyecto[]> {
    await this.db.read();
    return this.db.data.proyectos;
  }

  /**
   * Busca un proyecto por su identificador único.
   * @param id Identificador del proyecto a buscar.
   * @returns El proyecto encontrado, o undefined si no existe.
   */
  async buscarPorId(id: string): Promise<Proyecto | undefined> {
    await this.db.read();
    return this.db.data.proyectos.find((proyecto) => proyecto.id === id);
  }

  /**
   * Crea un nuevo proyecto y lo persiste en el archivo JSON.
   * @param datos Datos del proyecto sin incluir el id.
   * @returns El proyecto creado, incluyendo su nuevo id.
   */
  async crear(datos: Omit<Proyecto, 'id'>): Promise<Proyecto> {
    await this.db.read();

    const nuevoProyecto: Proyecto = {
      id: randomUUID(),
      ...datos,
    };

    this.db.data.proyectos.push(nuevoProyecto);
    await this.db.write();

    return nuevoProyecto;
  }

  /**
   * Actualiza los datos de un proyecto existente.
   * @param id Identificador del proyecto a actualizar.
   * @param cambios Campos a modificar.
   * @returns El proyecto actualizado, o undefined si no existe.
   */
  async actualizar(
    id: string,
    cambios: Partial<Omit<Proyecto, 'id'>>,
  ): Promise<Proyecto | undefined> {
    await this.db.read();

    const indice = this.db.data.proyectos.findIndex((proyecto) => proyecto.id === id);
    if (indice === -1) {
      return undefined;
    }

    this.db.data.proyectos[indice] = {
      ...this.db.data.proyectos[indice],
      ...cambios,
    };

    await this.db.write();
    return this.db.data.proyectos[indice];
  }

  /**
   * Elimina un proyecto por su identificador.
   * @param id Identificador del proyecto a eliminar.
   * @returns true si se eliminó correctamente, false si no existía.
   */
  async eliminar(id: string): Promise<boolean> {
    await this.db.read();

    const indiceInicial = this.db.data.proyectos.length;
    this.db.data.proyectos = this.db.data.proyectos.filter((proyecto) => proyecto.id !== id);

    const seElimino = this.db.data.proyectos.length < indiceInicial;
    if (seElimino) {
      await this.db.write();
    }

    return seElimino;
  }
}
