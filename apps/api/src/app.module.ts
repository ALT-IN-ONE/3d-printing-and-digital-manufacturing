import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { validateEnvironment } from './configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['../../.env', '.env'],
      validate: validateEnvironment,
      isGlobal: true,
    }),
  ],
  controllers: [HealthController],
})
export class AppModule {}
