import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { ModulesModule } from './modules/modules.module';
import {
  AuthenticationModule,
  google,
} from '@nestjs/authentication';
import { MinioModule } from './minio/minio.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthenticationModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        session: {
          absoluteTtl: '7d',
          idleTtl: '1d',
          trustedOrigins: [
            configService.getOrThrow<string>('FRONTEND_URL'),
          ],
        },
        accessToken: {
          key: configService.getOrThrow<string>('JWT_ACCESS_SECRET'),
          issuer: 'busgo',
          audience: 'busgo-api',
          ttl: '15m',
        },
        refreshToken: {
          ttl: '7d',
          absoluteTtl: '30d',
        },
        // oidc: {
        //   callbackUrl: `${configService.getOrThrow<string>('APP_URL')}` + '/api/auth/oidc/:provider/calback',
        //   providers: {
        //     google: google({
        //       clientId: configService.getOrThrow<string>('GOOGLE_CLIENT_ID'),
        //       clientSecret: configService.getOrThrow<string>('GOOGLE_CLIENT_SECRET'),
        //     }),
        //   },
        //   redirectAfterLogin: '/dashboard',
        // }
      }),
      inject: [ConfigService],
    }),
    DatabaseModule,
    MinioModule,
    ModulesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
