import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable()
export class ApiLoggerInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log(`[API Request] ${req.method} → ${req.url}`, req.body || '');

    const startTime = Date.now();

    return next.handle(req).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            const duration = Date.now() - startTime;
            console.log(
              `%c[API Response] ${req.method} → ${req.url} (${duration} ms)`,
              'color: green; font-weight: bold;',
              event.body
            );
          }
        },
        error: (error: HttpErrorResponse) => {
          const duration = Date.now() - startTime;
          console.error(
            `%c[API Error] ${req.method} → ${req.url} (${duration} ms)`,
            'color: red; font-weight: bold;',
            error.message
          );
        }
      })
    );
  }
}
