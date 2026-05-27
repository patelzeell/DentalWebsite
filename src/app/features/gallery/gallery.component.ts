import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Gallery</span>
          <h1>A look inside Bhavna Dental Care.</h1>
          <p>Explore our treatment rooms, consultation spaces, sterilization setup, and patient-friendly clinic environment.</p>
        </div>
      </section>
      <section class="section">
        <div class="container grid grid-3">
          <figure class="card gallery-item" *ngFor="let item of gallery">
            <img [src]="item.image" [alt]="item.title">
            <figcaption class="card-body"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></figcaption>
          </figure>
        </div>
      </section>
    </div>
  `
})
export class GalleryComponent {
  gallery = [
    { title: 'Reception', text: 'A calm check-in area for new and returning patients.', image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=900&q=80' },
    { title: 'Treatment room', text: 'Modern dental chairs and digital diagnostic equipment.', image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80' },
    { title: 'Consultation', text: 'Clear treatment planning with visual explanations.', image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80' },
    { title: 'Sterilization', text: 'Dedicated instrument processing and hygiene workflow.', image: 'https://images.unsplash.com/photo-1588776814546-ec7e37745525?auto=format&fit=crop&w=900&q=80' },
    { title: 'Smile design', text: 'Cosmetic planning for whitening, bonding, veneers, and reshaping.', image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=900&q=80' },
    { title: 'Family care', text: 'Comfortable appointments for adults, teens, and children.', image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80' }
  ];
}
