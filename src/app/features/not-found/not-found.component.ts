import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you opened does not exist. Return to the homepage or book an appointment.</p>
        <div class="hero-actions" style="margin-top:24px;">
          <a routerLink="/home" class="btn-primary">Go home</a>
          <a routerLink="/appointment" class="btn-outline">Book appointment</a>
        </div>
      </div>
    </section>
  `
})
export class NotFoundComponent {}
