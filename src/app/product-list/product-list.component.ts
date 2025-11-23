import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Список продуктів</h2>
    <ul>
      <li *ngFor="let p of products" (click)="openProduct(p.id)">
        {{ p.name }}
      </li>
    </ul>
  `
})
export class ProductListComponent {
  products = [
    { id: 1, name: 'Телефон' },
    { id: 2, name: 'Ноутбук' },
    { id: 3, name: 'Навушники' }
  ];

  constructor(private router: Router) {}

  openProduct(id: number) {
    this.router.navigate(['/products', id]);
  }
}
