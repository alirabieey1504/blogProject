import { Controller, Get } from '@nestjs/common';
import { AppService } from '../../applications/useCase/wellcomeToUsecase/wellcome.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
