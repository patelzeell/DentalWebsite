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
          <span class="eyebrow">About us</span>
          <h1>Patient-first dentistry with modern clinical standards.</h1>
          <p>Bhavna Dental Care is a multi-specialty dental practice focused on prevention, careful diagnosis, ethical treatment planning, and comfortable care for every age group.</p>
        </div>
      </section>
      <section class="section">
        <div class="container split">
          <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80" alt="Modern dental clinic treatment room">
          <div>
            <span class="eyebrow">Our approach</span>
            <h2 class="section-title">We build trust before we build treatment plans.</h2>
            <p class="section-subtitle">Our team combines digital dentistry, strict sterilization, and practical communication so patients understand what is urgent, what can wait, and how to keep their teeth healthier for longer.</p>
            <ul class="list-check">
              <li><i class="fas fa-check-circle"></i> Digital X-rays and intraoral scans for precise diagnosis.</li>
              <li><i class="fas fa-check-circle"></i> Sterilization protocols for instruments, surfaces, and clinical rooms.</li>
              <li><i class="fas fa-check-circle"></i> Treatment plans that include options, timelines, and maintenance guidance.</li>
              <li><i class="fas fa-check-circle"></i> Child-friendly and anxiety-aware appointment flow.</li>
            </ul>
          </div>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container grid grid-4">
          <article class="card" *ngFor="let value of values">
            <span class="icon-box"><i [class]="value.icon"></i></span>
            <h3>{{ value.title }}</h3>
            <p>{{ value.text }}</p>
          </article>
        </div>
      </section>
      <section class="section">
        <div class="container split">
          <div>
            <span class="eyebrow">Ready to visit</span>
            <h2 class="section-title">Start with a complete dental checkup.</h2>
            <p class="section-subtitle">We will assess teeth, gums, bite, smile goals, and any pain points, then recommend a clear next step.</p>
            <a routerLink="/appointment" class="btn-primary"><i class="fas fa-calendar-check"></i> Book an appointment</a>
          </div>
          <img src="https://images.unsplash.com/photo-1588776814546-ec7e37745525?auto=format&fit=crop&w=1000&q=80" alt="Dental team preparing a clinic room">
        </div>
      </section>
    </div>
  `
})
export class AboutComponent {
  values = [
    { icon: 'fas fa-user-doctor', title: 'Specialist care', text: 'General dentists, cosmetic specialists, orthodontic support, and implant planning under one roof.' },
    { icon: 'fas fa-shield-virus', title: 'Strict hygiene', text: 'Clean clinical rooms, sterilized instruments, and careful infection-control workflows.' },
    { icon: 'fas fa-face-smile', title: 'Comfort focus', text: 'Clear explanations, gentle technique, and pain-control options for nervous patients.' },
    { icon: 'fas fa-indian-rupee-sign', title: 'Clear pricing', text: 'Transparent estimates before treatment begins, with phased options for larger cases.' }
  ];
}
