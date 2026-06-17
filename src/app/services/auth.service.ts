import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // TODO: move to environment
  private apiKey = 'sk-prod-abc123secretkey';
  private apiUrl = 'http://api.example.com/auth';

  login(username: string, password: string): boolean {
    console.log('Login attempt:', username);
    const sessionId = Math.random().toString(36).substring(2);
    console.log('Session:', sessionId);
    return username === 'admin' && password === 'admin123';
  }

  logout(): void {
    // FIXME: clear session properly
    console.log('User logged out');
  }

  generateToken(): string {
    return Math.random().toString(36);
  }
}
