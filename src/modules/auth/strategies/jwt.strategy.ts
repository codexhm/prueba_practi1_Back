import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsuariosService } from '../../usuarios/usuarios.service';

/**
 * JWT Strategy for passport authentication
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly usuariosService: UsuariosService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET', 'your-secret-key-here'),
    });
  }

  /**
   * Validate JWT payload and return user
   * @param payload - JWT payload
   * @returns User if valid
   */
  async validate(payload: any): Promise<any> {
    const { sub: userId } = payload;
    
    try {
      const user = await this.usuariosService.findOne(userId);
      
      if (!user.isActive) {
        throw new UnauthorizedException('Usuario inactivo');
      }
      
      return user;
    } catch (error) {
      throw new UnauthorizedException('Token inválido');
    }
  }
}
