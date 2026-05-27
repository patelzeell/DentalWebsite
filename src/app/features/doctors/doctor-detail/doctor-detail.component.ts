import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

const DOCTORS: Record<string, { name: string; role: string; image: string; bio: string; focus: string[]; experience: string; }> = {
  'chandani-joshi': {
    name: 'Dr. Chandani Joshi Vyas',
    role: 'BDS, MDS - Prosthodontist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=80',
    bio: 'Dr. Chandani Joshi Vyas leads Bhavna Dental Care with prosthodontic expertise in crowns, bridges, tooth replacement, smile rehabilitation, restorative dentistry and comfortable long-term treatment planning.',
    focus: ['Prosthodontic care', 'Crowns and bridges', 'Tooth replacement planning', 'Smile rehabilitation', 'Restorative dentistry'],
    experience: 'BDS, MDS'
  }
};

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">{{ doctor().role }}</span>
          <h1>{{ doctor().name }}</h1>
          <p>{{ doctor().bio }}</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <article class="card">
            <img [src]="doctor().image" [alt]="doctor().name" style="width:100%;height:430px;object-fit:cover;border-radius:8px;margin-bottom:26px;">
            <h2 class="section-title" style="font-size:36px;">Clinical focus</h2>
            <ul class="list-check">
              <li *ngFor="let item of doctor().focus"><i class="fas fa-check-circle"></i> {{ item }}</li>
            </ul>
          </article>
          <aside class="card sidebar">
            <h3>Profile</h3>
            <div class="info-row"><span>Experience</span><strong>{{ doctor().experience }}</strong></div>
            <div class="info-row"><span>Role</span><strong>{{ doctor().role }}</strong></div>
            <a routerLink="/appointment" class="btn-primary" style="width:100%;margin-top:22px;">Book with doctor</a>
            <a routerLink="/doctors" class="btn-outline" style="width:100%;margin-top:12px;">Back to doctors</a>
          </aside>
        </div>
      </section>
    </div>
  `
})
export class DoctorDetailComponent {
  private route = inject(ActivatedRoute);
  doctor = computed(() => DOCTORS[this.route.snapshot.paramMap.get('id') || ''] || DOCTORS['chandani-joshi']);
}
