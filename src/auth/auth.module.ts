import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';

import {
  AuthModule as BetterAuthModule,
  AuthService as BetterAuthService,
} from '@thallesp/nestjs-better-auth';
import { auth } from '../../auth';

@Module({
  imports: [
    BetterAuthModule.forRoot({
      auth,
      isGlobal: true,
      disableGlobalAuthGuard: true,
    }),
  ],
  providers: [AuthService, BetterAuthService],
  exports: [AuthService],
})
export class AuthModule {
  static forRoot() {
    throw new Error('Method not implemented.');
  }
}
