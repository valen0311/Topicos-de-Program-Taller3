import { Injectable, OnModuleInit } from '@nestjs/common';
import { join } from 'path';
import { randomUUID } from 'crypto';
import type { Low } from 'lowdb';
import { Usuario } from './models/usuario.model.js';

/**
 * Estructura de datos persistida en el archivo usuarios.json.
 */
interface UsuariosData {
  usuarios: Usuario[];
}

/**
 * Repository encargado de leer y escribir los datos de Usuario
 * en el archivo JSON correspondiente, utilizando lowdb como
 * motor de persistencia liviano.
 */
@Injectable()
export class UsuariosRepository implements OnModuleInit {
  private db!: Low<UsuariosData>;

  /**
   * Inicializa la conexión con el archivo JSON al arrancar el módulo.
   * Se usa import dinámico porque lowdb v7 es un paquete ESM puro,
   * incompatible con un import estático en un proyecto compilado a CommonJS.
   */
  async onModuleInit(): Promise<void> {
    const { Low } = await import('lowdb');
    const { JSONFile } = await import('lowdb/node');

    const filePath = join(process.cwd(), 'data', 'usuarios.json');
    const adapter = new JSONFile<UsuariosData>(filePath);
    this.db = new Low<UsuariosData>(adapter, { usuarios: [] });

    await this.db.read();
  }

  /**
   * Obtiene todos los usuarios registrados.
   * @returns Arreglo con todos los usuarios.
   */
  async buscarTodos(): Promise<Usuario[]> {
    await this.db.read();
    return this.db.data.usuarios;
  }

  /**
   * Busca un usuario por su identificador único.
   * @param id Identificador del usuario a buscar.
   * @returns El usuario encontrado, o undefined si no existe.
   */
  async buscarPorId(id: string): Promise<Usuario | undefined> {
    await this.db.read();
    return this.db.data.usuarios.find((usuario) => usuario.id === id);
  }

  /**
   * Crea un nuevo usuario y lo persiste en el archivo JSON.
   * @param datos Datos del usuario sin incluir el id (se genera automáticamente).
   * @returns El usuario creado, incluyendo su nuevo id.
   */
  async crear(datos: Omit<Usuario, 'id'>): Promise<Usuario> {
    await this.db.read();

    const nuevoUsuario: Usuario = {
      id: randomUUID(),
      ...datos,
    };

    this.db.data.usuarios.push(nuevoUsuario);
    await this.db.write();

    return nuevoUsuario;
  }

  /**
   * Actualiza los datos de un usuario existente.
   * @param id Identificador del usuario a actualizar.
   * @param cambios Campos a modificar.
   * @returns El usuario actualizado, o undefined si no existe.
   */
  async actualizar(
    id: string,
    cambios: Partial<Omit<Usuario, 'id'>>,
  ): Promise<Usuario | undefined> {
    await this.db.read();

    const indice = this.db.data.usuarios.findIndex((usuario) => usuario.id === id);
    if (indice === -1) {
      return undefined;
    }

    this.db.data.usuarios[indice] = {
      ...this.db.data.usuarios[indice],
      ...cambios,
    };

    await this.db.write();
    return this.db.data.usuarios[indice];
  }

  /**
   * Elimina un usuario por su identificador.
   * @param id Identificador del usuario a eliminar.
   * @returns true si se eliminó correctamente, false si no existía.
   */
  async eliminar(id: string): Promise<boolean> {
    await this.db.read();

    const indiceInicial = this.db.data.usuarios.length;
    this.db.data.usuarios = this.db.data.usuarios.filter((usuario) => usuario.id !== id);

    const seElimino = this.db.data.usuarios.length < indiceInicial;
    if (seElimino) {
      await this.db.write();
    }

    return seElimino;
  }
}
