import { Module } from '@nestjs/common';
import { UserModule } from '../admin/system/user/user.module';
import { AuthService } from './auth.service';
import { JwtAuthProvider } from './jwt-auth.provider';
import { PermissionPolicy } from './permission.polocy';
import { AuthController } from './auth.controller';

@Module({
    imports: [
        UserModule,
    ],
    providers: [
        AuthService, 
        JwtAuthProvider, 
        PermissionPolicy,
    ],
    controllers: [
        AuthController,
    ]
})
export class AuthModule {}
