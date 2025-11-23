import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Головна сторінка</h2>
    <button (click)="login()">Увійти</button>
  `
})
export class HomeComponent {
  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(); // авторизуємо користувача
    this.router.navigate(['/products']); // переходимо на список продуктів
  }
}
