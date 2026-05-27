import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <section class="hero">
        <div class="container hero-content">
          <span class="eyebrow"><i class="fas fa-shield-heart"></i> Trusted family dental care</span>
          <h1>Healthy smiles with calm, precise dental treatment.</h1>
          <p>Bhavna Dental Care brings preventive care, cosmetic smile design, implants, orthodontics, and emergency dentistry together in a modern clinic built around patient comfort.</p>
          <div class="hero-actions">
            <a routerLink="/appointment" class="btn-primary"><i class="fas fa-calendar-check"></i> Book Appointment</a>
            <a routerLink="/services" class="btn-outline"><i class="fas fa-tooth"></i> View Services</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container split">
          <div>
            <span class="eyebrow">Why Bhavna Dental Care</span>
            <h2 class="section-title">A dental clinic designed for clear decisions and comfortable visits.</h2>
            <p class="section-subtitle">We explain each diagnosis, show your options, and build a treatment plan that fits your oral health, timeline, and budget.</p>
            <div class="feature-list">
              <div class="feature-item">
                <span class="icon-box"><i class="fas fa-x-ray"></i></span>
                <div><h3>Digital diagnostics</h3><p>High-resolution imaging helps catch issues early and plan treatment with better accuracy.</p></div>
              </div>
              <div class="feature-item">
                <span class="icon-box"><i class="fas fa-hand-holding-medical"></i></span>
                <div><h3>Gentle chairside care</h3><p>We use a patient-first approach for anxious adults, children, and complex treatment needs.</p></div>
              </div>
              <div class="feature-item">
                <span class="icon-box"><i class="fas fa-file-medical"></i></span>
                <div><h3>Transparent treatment plans</h3><p>Every visit includes clear next steps, pricing guidance, and prevention advice.</p></div>
              </div>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=80" alt="Dentist discussing a treatment plan with a patient">
        </div>
      </section>

      <section class="section section-alt">
        <div class="container">
          <span class="eyebrow">Popular treatments</span>
          <h2 class="section-title">Complete dental care in one place.</h2>
          <p class="section-subtitle">From routine cleanings to full smile rehabilitation, our services are organized around long-term oral health.</p>
          <div class="grid grid-3">
            <article class="card service-card" *ngFor="let service of services">
              <img [src]="service.image" [alt]="service.title">
              <div class="card-body">
                <div class="meta">{{ service.meta }}</div>
                <h3>{{ service.title }}</h3>
                <p>{{ service.text }}</p>
                <a class="link-more" [routerLink]="['/services', service.id]">Learn more <i class="fas fa-arrow-right"></i></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container grid grid-3">
          <article class="card" *ngFor="let item of process">
            <span class="icon-box"><i [class]="item.icon"></i></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {
  services = [
    { id: 'general-dentistry', meta: 'Prevention', title: 'General Dentistry', text: 'Checkups, cleanings, fillings, gum care, and long-term prevention.', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80' },
    { id: 'cosmetic-dentistry', meta: 'Smile design', title: 'Cosmetic Dentistry', text: 'Whitening, veneers, bonding, and minimally invasive smile improvements.', image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=900&q=80' },
    { id: 'dental-implants', meta: 'Restoration', title: 'Dental Implants', text: 'Implant planning, placement support, crowns, and full-mouth rehabilitation.', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80' }
  ];

  process = [
    { icon: 'fas fa-comments', title: 'Consultation', text: 'We listen first, examine carefully, and explain the problem in plain language.' },
    { icon: 'fas fa-clipboard-list', title: 'Personal plan', text: 'You receive a phased plan with priorities, costs, time estimates, and alternatives.' },
    { icon: 'fas fa-heart-pulse', title: 'Follow-up care', text: 'After treatment, we track healing and help protect the result with prevention visits.' }
  ];
}
