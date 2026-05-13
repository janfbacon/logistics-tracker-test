import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  username: string;
  role: 'driver' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly MOCK_DRIVERS = [
    { id: '1', username: 'driver1', password: 'driver123', role: 'driver' as const },
    { id: '2', username: 'driver2', password: 'driver123', role: 'driver' as const },
    { id: '3', username: 'admin', password: 'admin123', role: 'admin' as const }
  ];

  private _currentUser = signal<User | null>(null);
  public readonly currentUser = this._currentUser.asReadonly();
  public readonly isAuthenticated = computed(() => this._currentUser() !== null);
  public readonly isDriver = computed(() => this._currentUser()?.role === 'driver');
  public readonly isAdmin = computed(() => this._currentUser()?.role === 'admin');

  login(username: string, password: string): boolean {
    const user = this.MOCK_DRIVERS.find(
      d => d.username === username && d.password === password
    );

    if (user) {
      this._currentUser.set({ id: user.id, username: user.username, role: user.role });
      return true;
    }
    return false;
  }

  logout(): void {
    this._currentUser.set(null);
  }
}
