import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/**
 * Controlador HTTP raíz, generado por el scaffold de Nest.
 * No forma parte de la API GraphQL del dominio; se conserva
 * únicamente como endpoint de verificación (health check) sobre HTTP.
 */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * Responde con un mensaje fijo para confirmar que el servidor HTTP
   * está en ejecución.
   * @returns Mensaje de saludo.
   */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
