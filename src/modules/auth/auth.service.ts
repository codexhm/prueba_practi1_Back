import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsuariosService } from '../usuarios/usuarios.service';
import { LoginDto } from './models/login.dto';
import { AuthResponseDto } from './models/auth-response.dto';
import { RefreshTokenDto } from './models/refresh-token.dto';
import { UsuarioResponseDto } from '../usuarios/models/usuario-response.dto';

/**
 * Service for handling authentication
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Authenticate user with email and password
   * @param loginDto - Login credentials
   * @returns Authentication response with tokens
   */
  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.validateUser(loginDto.email, loginDto.password);
    
    if (!user.isActive) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    const tokens = await this.generateTokens(user.id);
    const userResponse = new UsuarioResponseDto(user);

    return new AuthResponseDto({
      ...tokens,
      tokenType: 'Bearer',
      user: userResponse,
    });
  }

  /**
   * Refresh access token using refresh token
   * @param refreshTokenDto - Refresh token data
   * @returns New authentication response with tokens
   */
  async refresh(refreshTokenDto: RefreshTokenDto): Promise<AuthResponseDto> {
    try {
      const payload = this.jwtService.verify(refreshTokenDto.refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET', 'your-refresh-secret-key-here'),
      });

      const user = await this.usuariosService.findOne(payload.sub);
      
      if (!user.isActive) {
        throw new UnauthorizedException('Usuario inactivo');
      }

      const tokens = await this.generateTokens(user.id);

      return new AuthResponseDto({
        ...tokens,
        tokenType: 'Bearer',
        user,
      });
    } catch (error) {
      throw new UnauthorizedException('Token de actualización inválido');
    }
  }

  /**
   * Validate user credentials
   * @param email - User email
   * @param password - User password
   * @returns User if valid
   */
  private async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usuariosService.findByEmail(email);
    
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await user.comparePassword(password);
    
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    return user;
  }

  /**
   * Generate access and refresh tokens
   * @param userId - User ID
   * @returns Token pair with expiration info
   */
  private async generateTokens(userId: string): Promise<{
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }> {
    const payload = { sub: userId };
    
    const accessTokenExpiresIn = this.configService.get<string>('JWT_EXPIRES_IN', '1h');
    const refreshTokenExpiresIn = this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '7d');

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_SECRET', 'your-secret-key-here'),
        expiresIn: accessTokenExpiresIn,
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET', 'your-refresh-secret-key-here'),
        expiresIn: refreshTokenExpiresIn,
      }),
    ]);

    return {
      accessToken,
      refreshToken,
      expiresIn: this.parseExpirationTime(accessTokenExpiresIn),
    };
  }

  /**
   * Parse expiration time string to seconds
   * @param expirationTime - Expiration time string (e.g., '1h', '30m')
   * @returns Expiration time in seconds
   */
  private parseExpirationTime(expirationTime: string): number {
    const match = expirationTime.match(/^(\d+)([smhd])$/);
    
    if (!match) {
      return 3600; // Default to 1 hour
    }

    const value = parseInt(match[1], 10);
    const unit = match[2];

    switch (unit) {
      case 's':
        return value;
      case 'm':
        return value * 60;
      case 'h':
        return value * 60 * 60;
      case 'd':
        return value * 24 * 60 * 60;
      default:
        return 3600;
    }
  }
}
