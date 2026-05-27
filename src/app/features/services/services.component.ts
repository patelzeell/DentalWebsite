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
          <span class="eyebrow">Services</span>
          <h1>Dental treatments for prevention, repair, alignment, and smile confidence.</h1>
          <p>Choose a service to see treatment details, typical appointment flow, and when it may be recommended.</p>
        </div>
      </section>
      <section class="section">
        <div class="container grid grid-3">
          <article class="card service-card" *ngFor="let service of services">
            <img [src]="service.image" [alt]="service.title">
            <div class="card-body">
              <div class="meta">{{ service.category }}</div>
              <h3>{{ service.title }}</h3>
              <p>{{ service.summary }}</p>
              <a class="link-more" [routerLink]="['/services', service.id]">View details <i class="fas fa-arrow-right"></i></a>
            </div>
          </article>
        </div>
      </section>
    </div>
  `
})
export class ServicesComponent {
  services = [
    { id: 'general-dentistry', category: 'Preventive care', title: 'General Dentistry', summary: 'Routine checkups, cleanings, fillings, gum care, and tooth-saving advice.', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80' },
    { id: 'cosmetic-dentistry', category: 'Smile design', title: 'Cosmetic Dentistry', summary: 'Whitening, veneers, bonding, enamel contouring, and smile makeover planning.', image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=900&q=80' },
    { id: 'restorative-dentistry', category: 'Repair', title: 'Restorative Dentistry', summary: 'Crowns, bridges, inlays, root canal restoration, and damaged tooth rebuilding.', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80' },
    { id: 'dental-implants', category: 'Replacement', title: 'Dental Implants', summary: 'Implant crowns, bridges, full-arch planning, and long-term replacement support.', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80' },
    { id: 'orthodontics', category: 'Alignment', title: 'Orthodontics', summary: 'Braces and clear aligner planning for crowding, spacing, bite, and smile alignment.', image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80' },
    { id: 'pediatric-dentistry', category: 'Children', title: 'Pediatric Dentistry', summary: 'Child checkups, fluoride, sealants, habit guidance, and early cavity treatment.', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80' }
  ];
}
