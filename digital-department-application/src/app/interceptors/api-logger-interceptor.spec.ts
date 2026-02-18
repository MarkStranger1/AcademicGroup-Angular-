import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { of } from 'rxjs';
import { ApiLoggerInterceptor } from './api-logger-interceptor';

describe('ApiLoggerInterceptor', () => {
  let interceptor: ApiLoggerInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    interceptor = new ApiLoggerInterceptor();
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should log requests', () => {
    const req = new HttpRequest('GET', '/test');
    const next: HttpHandler = {
      handle: (request: HttpRequest<any>) => {
        return of({} as HttpEvent<any>);
      }
    };

    const consoleSpy = spyOn(console, 'log');

    interceptor.intercept(req, next).subscribe();

    expect(consoleSpy).toHaveBeenCalledWith('API Request:', req);
  });
});
