import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, tap } from "rxjs";
import { LoginRequest, AuthResponse, RegisterRequest } from "../models/auth.model";

@Injectable({ providedIn: 'root' })
export class AuthService {
private apiUrl = environment.apiUrl + '/auth';
private tokenKey = 'access_token';


constructor(private http: HttpClient) {}


login(payload: LoginRequest): Observable<AuthResponse> {
return this.http.post<AuthResponse>(`${this.apiUrl}/login`, payload)
.pipe(tap(res => localStorage.setItem(this.tokenKey, res.accessToken)));
}


register(payload: RegisterRequest): Observable<void> {
return this.http.post<void>(`${this.apiUrl}/register`, payload);
}


forgotPassword(email: string): Observable<void> {
return this.http.post<void>(`${this.apiUrl}/forgot-password`, { email });
}


resetPassword(token: string, password: string): Observable<void> {
return this.http.post<void>(`${this.apiUrl}/reset-password`, { token, password });
}


logout(): void {
localStorage.removeItem(this.tokenKey);
}


get token(): string | null {
return localStorage.getItem(this.tokenKey);
}


isAuthenticated(): boolean {
return !!this.token;
}
}