import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { RolUser } from '../enums/rol-user.enum';

/**
 * Guard to check if user is admin
 */
@Injectable()
export class AdminGuard implements CanActivate {
  /**
   * Determine if user can activate the route based on admin role
   * @param context - Execution context
   * @returns True if user is admin
   */
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Usuario no autenticado');
    }

    if (user.rolUser !== RolUser.ADMIN) {
      throw new ForbiddenException('Solo los administradores pueden realizar esta acción');
    }

    return true;
  }
}
