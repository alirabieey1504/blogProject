import { Module } from '@nestjs/common';
import { AppService } from '../../applications/useCase/wellcomeToUsecase/wellcome.service';
import { AppController } from '../controller/app.controller';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
