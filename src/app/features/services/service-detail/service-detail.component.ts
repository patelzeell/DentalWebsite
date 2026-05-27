import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

const SERVICES: Record<string, { title: string; category: string; image: string; intro: string; includes: string[]; bestFor: string[]; duration: string; visits: string; }> = {
  'general-dentistry': {
    title: 'General Dentistry',
    category: 'Preventive care',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=80',
    intro: 'Routine dental care keeps small problems from becoming painful, expensive emergencies. This service covers examinations, cleanings, fillings, gum health, and prevention planning.',
    includes: ['Complete oral examination', 'Scaling and polishing', 'Tooth-colored fillings', 'Gum health screening', 'Home-care guidance'],
    bestFor: ['Six-month dental checkups', 'Sensitivity or mild tooth pain', 'Bleeding gums', 'Early cavities'],
    duration: '30 - 60 minutes',
    visits: '1 visit for most cases'
  },
  'cosmetic-dentistry': {
    title: 'Cosmetic Dentistry',
    category: 'Smile design',
    image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1100&q=80',
    intro: 'Cosmetic dentistry improves tooth color, shape, proportion, and smile harmony while protecting natural tooth structure whenever possible.',
    includes: ['Smile evaluation', 'Professional whitening', 'Composite bonding', 'Porcelain veneers', 'Digital smile planning'],
    bestFor: ['Stained teeth', 'Small chips or gaps', 'Uneven tooth shape', 'Smile makeover goals'],
    duration: '45 - 90 minutes',
    visits: '1 - 3 visits'
  },
  'restorative-dentistry': {
    title: 'Restorative Dentistry',
    category: 'Repair',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80',
    intro: 'Restorative treatment rebuilds damaged, broken, heavily filled, or root canal treated teeth so they can function comfortably again.',
    includes: ['Crowns and bridges', 'Inlays and onlays', 'Root canal restoration', 'Tooth-colored repair', 'Bite evaluation'],
    bestFor: ['Broken teeth', 'Large cavities', 'Missing teeth', 'Old failing fillings'],
    duration: '60 - 120 minutes',
    visits: '1 - 2 visits'
  },
  'dental-implants': {
    title: 'Dental Implants',
    category: 'Replacement',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1100&q=80',
    intro: 'Dental implants replace missing tooth roots and support crowns, bridges, or full-arch restorations with strong long-term stability.',
    includes: ['3D treatment planning', 'Implant crown design', 'Bone and gum assessment', 'Maintenance instructions', 'Restoration follow-up'],
    bestFor: ['Single missing tooth', 'Multiple missing teeth', 'Loose dentures', 'Long-term tooth replacement'],
    duration: 'Case dependent',
    visits: 'Planned in phases'
  },
  orthodontics: {
    title: 'Orthodontics',
    category: 'Alignment',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=80',
    intro: 'Orthodontic care improves crowding, spacing, bite balance, and smile alignment using braces or clear aligners based on your case.',
    includes: ['Alignment consultation', 'Braces planning', 'Clear aligner screening', 'Retention planning', 'Progress reviews'],
    bestFor: ['Crowded teeth', 'Spacing', 'Bite concerns', 'Relapse after past braces'],
    duration: '20 - 40 minutes per review',
    visits: 'Monthly or planned reviews'
  },
  'pediatric-dentistry': {
    title: 'Pediatric Dentistry',
    category: 'Children',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=80',
    intro: 'Pediatric dentistry keeps children comfortable while building good oral habits and catching growth or cavity issues early.',
    includes: ['Child dental checkups', 'Fluoride and sealants', 'Cavity prevention', 'Habit counseling', 'Early orthodontic screening'],
    bestFor: ['First dental visit', 'Milk tooth cavities', 'Thumb-sucking habits', 'Preventive care'],
    duration: '20 - 45 minutes',
    visits: '1 visit for checkups'
  }
};

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">{{ service().category }}</span>
          <h1>{{ service().title }}</h1>
          <p>{{ service().intro }}</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <article class="card">
            <img [src]="service().image" [alt]="service().title" style="width:100%;height:360px;object-fit:cover;border-radius:8px;margin-bottom:26px;">
            <h2 class="section-title" style="font-size:36px;">What is included</h2>
            <ul class="list-check">
              <li *ngFor="let item of service().includes"><i class="fas fa-check-circle"></i> {{ item }}</li>
            </ul>
            <h2 class="section-title" style="font-size:36px;margin-top:38px;">Best for</h2>
            <ul class="list-check">
              <li *ngFor="let item of service().bestFor"><i class="fas fa-check-circle"></i> {{ item }}</li>
            </ul>
          </article>
          <aside class="card sidebar">
            <h3>Service summary</h3>
            <div class="info-row"><span>Duration</span><strong>{{ service().duration }}</strong></div>
            <div class="info-row"><span>Visits</span><strong>{{ service().visits }}</strong></div>
            <div class="info-row"><span>Clinic</span><strong>Bhavna Dental Care</strong></div>
            <a routerLink="/appointment" class="btn-primary" style="width:100%;margin-top:22px;"><i class="fas fa-calendar-check"></i> Book this service</a>
            <a routerLink="/services" class="btn-outline" style="width:100%;margin-top:12px;">Back to services</a>
          </aside>
        </div>
      </section>
    </div>
  `
})
export class ServiceDetailComponent {
  private route = inject(ActivatedRoute);
  service = computed(() => SERVICES[this.route.snapshot.paramMap.get('id') || ''] || SERVICES['general-dentistry']);
}
