import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Get,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './models/login.dto';
import { AuthResponseDto } from './models/auth-response.dto';
import { RefreshTokenDto } from './models/refresh-token.dto';

/**
 * Controller for authentication endpoints
 */
@ApiTags('auth')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * User login endpoint
   */
  @Post('login')
  @ApiOperation({ summary: 'Iniciar sesión de usuario' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Inicio de sesión exitoso',
    type: AuthResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Datos de entrada inválidos',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Credenciales inválidas',
  })
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return this.authService.login(loginDto);
  }

  /**
   * Refresh token endpoint
   */
  @Post('refresh')
  @ApiOperation({ summary: 'Refrescar token de acceso' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Token refrescado exitosamente',
    type: AuthResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Datos de entrada inválidos',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Token de actualización inválido',
  })
  async refresh(@Body() refreshTokenDto: RefreshTokenDto): Promise<AuthResponseDto> {
    return this.authService.refresh(refreshTokenDto);
  }

  /**
   * Health check endpoint for testing
   */
  @Get('admin/test')
  @ApiOperation({ summary: 'Endpoint de prueba para verificar el módulo de autenticación' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Módulo de autenticación funcionando correctamente',
  })
  async test(): Promise<{ message: string; timestamp: string }> {
    return {
      message: 'Módulo de autenticación funcionando correctamente',
      timestamp: new Date().toISOString(),
    };
  }
}
