import { inject } from "@angular/core"
import { AuthService } from "./auth.service";
import { CanActivateFn, Router } from "@angular/router";

export const adminGuard: CanActivateFn = () => {
    const auth = inject(AuthService);
    const router = inject(Router);

    if (auth.isLoggedIn() && auth.isAdmin()) return true;

    router.navigateByUrl('/');
    return false;
}