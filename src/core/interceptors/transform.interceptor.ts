import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { classToPlain } from 'class-transformer';

/**
 * Response transformation interceptor
 */
@Injectable()
export class TransformInterceptor implements NestInterceptor {
  /**
   * Intercept and transform response
   * @param context - Execution context
   * @param next - Call handler
   * @returns Observable with transformed response
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        // Transform class instances to plain objects
        if (data && typeof data === 'object') {
          return classToPlain(data);
        }
        return data;
      }),
    );
  }
}
