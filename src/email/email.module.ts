// src/email/email.module.ts
import { Global, Module } from '@nestjs/common';
import { MailService } from './email.service';

@Global() // optional: makes it available everywhere without importing
@Module({
  providers: [MailService],
  exports: [MailService],
})
export class EmailModule {}
