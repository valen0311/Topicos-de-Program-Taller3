import { Injectable } from '@nestjs/common';

/**
 * Servicio raíz, generado por el scaffold de Nest. No contiene
 * lógica de negocio del dominio; solo respalda el health check
 * expuesto por AppController.
 */
@Injectable()
export class AppService {
  /**
   * Genera el mensaje de saludo fijo del health check.
   * @returns Mensaje de saludo.
   */
  getHello(): string {
    return 'Hello World!';
  }
}
