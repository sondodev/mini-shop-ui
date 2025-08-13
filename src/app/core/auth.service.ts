import { computed, Injectable, signal, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { LoginResponse } from "./models";
import { firstValueFrom } from "rxjs";
import { environment } from "../../environments/environment";

const TOKEN_KEY = 'ms_token';
const ROLES_KEY = 'ms_roles';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
    private _token = signal<string | null>(localStorage.getItem(TOKEN_KEY));
    private _roles = signal<string[]>(JSON.parse(localStorage.getItem(ROLES_KEY) || '[]'));

    token = computed(() => this._token());
    roles = computed(() => this._roles());
    isLoggedIn = computed(() => !!this._token());
    isAdmin = computed(() => this._roles().includes('Admin'));

    private http = inject(HttpClient);

    async login(email: string, password: string) {
        const response = await firstValueFrom(this.http.post<LoginResponse>(`${environment.apiUrl}/api/auth/login`, { email, password }));

        if (response) {
            this._token.set(response.token);
            this._roles.set(response.roles);
            localStorage.setItem(TOKEN_KEY, response.token);
            localStorage.setItem(ROLES_KEY, JSON.stringify(response.roles));
        }
    }

    logout() {
        this._token.set(null);
        this._roles.set([]);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(ROLES_KEY);
    }
}