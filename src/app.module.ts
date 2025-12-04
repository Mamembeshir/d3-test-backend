import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DrizzleModule } from './drizzle/drizzle.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { OutlineController } from './outline/outline.controller';

import { EmailModule } from './email/email.module';

@Module({
  imports: [
    DrizzleModule,
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    EmailModule,
  ],
  controllers: [AppController, OutlineController],
  providers: [AppService],
})
export class AppModule {}
