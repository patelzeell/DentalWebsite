import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Dental blog</span>
          <h1>Practical dental guidance for patients and families.</h1>
          <p>Short articles to help you understand prevention, symptoms, treatment timing, and after-care.</p>
        </div>
      </section>
      <section class="section">
        <div class="container grid grid-3">
          <article class="card blog-card" *ngFor="let post of posts">
            <img [src]="post.image" [alt]="post.title">
            <div class="card-body">
              <div class="meta">{{ post.date }} / {{ post.category }}</div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.excerpt }}</p>
              <a class="link-more" [routerLink]="['/blog', post.slug]">Read article <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        </div>
      </section>
    </div>
  `
})
export class BlogComponent {
  posts = [
    { slug: 'when-to-book-cleaning', date: 'May 10, 2026', category: 'Prevention', title: 'How often should you book a dental cleaning?', excerpt: 'A simple guide to checkup timing, tartar buildup, and gum warning signs.', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80' },
    { slug: 'tooth-pain-warning-signs', date: 'Apr 22, 2026', category: 'Emergency', title: 'Tooth pain warning signs you should not ignore', excerpt: 'Understand when sensitivity is routine and when it needs urgent dental care.', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80' },
    { slug: 'whitening-vs-veneers', date: 'Mar 28, 2026', category: 'Cosmetic', title: 'Whitening, bonding, or veneers: what fits your smile?', excerpt: 'Compare common cosmetic options before deciding on a smile makeover.', image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=900&q=80' }
  ];
}
