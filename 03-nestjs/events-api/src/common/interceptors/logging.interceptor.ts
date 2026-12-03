import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { finalize, Observable } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const { method, path } = context.switchToHttp().getRequest<Request>();
    const startAt = performance.now();

    return next.handle().pipe(
      finalize(() => {
        const duaration = (performance.now() - startAt).toFixed(2);
        this.logger.log(`${method} ${path} - ${duaration} ms`);
      }),
    );
  }
}
