import { 
    AuthenticationRegistry, 
    JwtBearerProvider, 
    type JwtClaims 
} from "@nestjs/authentication";
import { Injectable } from "@nestjs/common";
import { UserService } from "../admin/system/user/user.service";
import { UserResponseDto } from "../admin/system/user/dto/user-response.dto";

@Injectable()
export class JwtAuthProvider extends JwtBearerProvider<UserResponseDto> {
    constructor(
        private readonly userService: UserService,
        registry: AuthenticationRegistry,
    ) {
        super({
            realm: 'busgo'
        });

        registry.registerProvider(this);
    }

    async validate(claims: JwtClaims): Promise<UserResponseDto | null> {
        const subject = claims.sub;
        
        // Validate JWT subject
        if (typeof subject !== 'string' || !/^[1-9]\d*$/.test(subject)) {
            return null;
        }

        // Convert subject to integer
        const userId = Number(subject);

        if (!Number.isSafeInteger(userId)) {
            return null;
        }

        const user = await this.userService.findOne(userId);

        if (!user || !user.isActive) {
            return null;
        }

        return user;
    }
}