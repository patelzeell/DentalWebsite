import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Contact</span>
          <h1>Visit Bhavna Dental Care or send us a message.</h1>
          <p>For urgent dental pain, call the emergency number. For regular appointments, use the form or booking page.</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <div class="grid grid-2">
            <article class="card" *ngFor="let item of info">
              <span class="icon-box"><i [class]="item.icon"></i></span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </article>
          </div>
          <form class="card sidebar" (ngSubmit)="sendContactToWhatsApp()">
            <h3>Send a message</h3>
            <div class="form-grid" style="grid-template-columns:1fr;">
              <label class="form-field"><span>Name</span><input type="text" name="contactName" [(ngModel)]="contact.name" placeholder="Your name" required></label>
              <label class="form-field"><span>Phone</span><input type="tel" name="contactPhone" [(ngModel)]="contact.phone" placeholder="+91 00000 00000" required></label>
              <label class="form-field"><span>Message</span><textarea name="contactMessage" [(ngModel)]="contact.message" placeholder="Tell us how we can help" required></textarea></label>
              <button class="btn-primary" type="submit">Submit enquiry</button>
            </div>
          </form>
        </div>
      </section>
      <section class="section section-alt">
        <div class="container split">
          <div>
            <span class="eyebrow">Location</span>
            <h2 class="section-title">Shree Imperial, Vijayrajnagar, Bhavnagar</h2>
            <p class="section-subtitle">Visit Bhavna Dental Care at 101, 1st Floor, Shree Imperial, near Jewels Circle, opposite Garg Hospital.</p>
            <a routerLink="/appointment" class="btn-primary">Book appointment</a>
          </div>
          <div class="card" style="min-height:330px;display:grid;place-items:center;background:linear-gradient(135deg,#e7f8fb,#eef6ff);">
            <div style="text-align:center;">
              <span class="icon-box" style="margin:auto;"><i class="fas fa-location-dot"></i></span>
              <h3>Bhavna Dental Care</h3>
              <p>101, 1st Floor, Shree Imperial, Nr. Jewels Circle, Opp. Garg Hospital, Vijayrajnagar, Bhavnagar - 364003</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class ContactComponent {
  private readonly whatsappNumber = '918460483295';

  contact = {
    name: '',
    phone: '',
    message: ''
  };

  info = [
    { icon: 'fas fa-phone', title: 'Phone', text: '+91 84604 83295' },
    { icon: 'fas fa-envelope', title: 'Email', text: 'bhavnacare9@gmail.com' },
    { icon: 'fas fa-clock', title: 'Hours', text: '9:30 AM - 1 PM, 4:30 PM - 8 PM' },
    { icon: 'fas fa-globe', title: 'Website', text: 'www.bhavnadentalcare.in' }
  ];

  sendContactToWhatsApp() {
    const message = [
      'Hello Bhavna Dental Care, I have a contact enquiry.',
      '',
      `Name: ${this.contact.name || '-'}`,
      `Phone: ${this.contact.phone || '-'}`,
      `Message: ${this.contact.message || '-'}`
    ].join('\n');

    window.open(`https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  }
}
