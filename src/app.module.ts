import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { NinjasModule } from './ninjas/ninjas.module.js';
import { AmarModule } from './amar/amar.module.js';
import { UserModule } from './user/user.module.js';
import { TypeOrmModule } from "@nestjs/typeorm";

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
        TypeOrmModule.forRoot({
      type: 'postgres',
          // Bug fix: database credentials/connection settings were hard-coded and shared; fixed to use environment settings with local defaults.
          host: process.env.DB_HOST ?? '127.0.0.1',
          port: Number(process.env.DB_PORT ?? 5433),
          username: process.env.DB_USERNAME ?? 'postgres',
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME ?? 'postgres',
      autoLoadEntities: true,
      synchronize: true,
    }),

    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'nexus-api',
    }),
    NinjasModule,
    AmarModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
