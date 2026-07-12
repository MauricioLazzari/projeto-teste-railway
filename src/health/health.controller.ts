import { Controller, Get } from '@nestjs/common';

// Controller responsável por expor a rota de health check
// Rota: GET /api/health
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      service: 'projeto-teste-railway',
      message: 'Tá aqui o teste seu gay',
      timestamp: new Date().toISOString(),
    };
  }
}
