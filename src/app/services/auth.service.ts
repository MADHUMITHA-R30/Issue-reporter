import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users: { [username: string]: string } = {}; // username -> password
  private currentUser: string | null = null;

  constructor() {
    const savedUsers = localStorage.getItem('citizens');
    if (savedUsers) this.users = JSON.parse(savedUsers);
  }

  register(username: string, password: string): boolean {
    if (this.users[username]) {
      return false; // already exists
    }
    this.users[username] = password;
    localStorage.setItem('citizens', JSON.stringify(this.users));
    return true;
  }

  login(username: string, password: string): boolean {
    if (this.users[username] && this.users[username] === password) {
      this.currentUser = username;
      localStorage.setItem('currentUser', username);
      return true;
    }
    return false;
  }

  getCurrentUser(): string | null {
    if (!this.currentUser) {
      this.currentUser = localStorage.getItem('currentUser');
    }
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }
}
