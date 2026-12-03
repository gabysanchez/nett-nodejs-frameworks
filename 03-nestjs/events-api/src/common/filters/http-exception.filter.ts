import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter<HttpException> {
  catch(exception: HttpException, host: ArgumentsHost): void {
    const http = host.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const statusCode = exception.getStatus();

    res.status(statusCode).json({
      statusCode,
      method: req.method,
      message: this.getMessage(exception),
      timestamp: new Date().toISOString(),
      path: req.path,
    });
  }

  private getMessage(exception: HttpException): string | string[] {
    const payload = exception.getResponse();

    if (typeof payload === 'string') {
      return payload;
    }

    if (!('message' in payload)) {
      return exception.message;
    }

    const message = payload.message;

    if (typeof message === 'string') {
      return message;
    }

    if (
      Array.isArray(message) &&
      message.every((item) => typeof item === 'string')
    ) {
      return message;
    }
    return exception.message;
  }
}
