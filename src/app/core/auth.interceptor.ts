import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "./auth.service";
import { catchError } from 'rxjs/operators';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthService);
    const router = inject(Router);

    const token = auth.token();
    const authRequest = token ? req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`
        }
    }) : req;
    
    return next(authRequest).pipe(
        catchError(err => {
            if (err instanceof HttpErrorResponse && err.status === 401) {
                auth.logout();
                router.navigateByUrl('/login');
            }
            throw err;
        })
    );
};