import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Book appointment</span>
          <h1>Tell us what you need and we will confirm your visit.</h1>
          <p>Fill the form and it will open WhatsApp with your appointment request ready to send to Bhavna Dental Care.</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <form class="card" (ngSubmit)="sendAppointmentToWhatsApp()">
            <div class="form-grid">
              <label class="form-field"><span>Full name</span><input type="text" name="fullName" [(ngModel)]="appointment.name" placeholder="Your full name" required></label>
              <label class="form-field"><span>Phone number</span><input type="tel" name="phone" [(ngModel)]="appointment.phone" placeholder="+91 00000 00000" required></label>
              <label class="form-field"><span>Email</span><input type="email" name="email" [(ngModel)]="appointment.email" placeholder="you@example.com"></label>
              <label class="form-field"><span>Preferred date</span><input type="date" name="date" [(ngModel)]="appointment.date"></label>
              <label class="form-field"><span>Service</span>
                <select name="service" [(ngModel)]="appointment.service">
                  <option>General Dentistry</option>
                  <option>Cosmetic Dentistry</option>
                  <option>Dental Implants</option>
                  <option>Orthodontics</option>
                  <option>Pediatric Dentistry</option>
                  <option>Emergency Dental Care</option>
                </select>
              </label>
              <label class="form-field"><span>Preferred time</span>
                <select name="time" [(ngModel)]="appointment.time">
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </label>
              <label class="form-field full"><span>Notes</span><textarea name="notes" [(ngModel)]="appointment.notes" placeholder="Pain, concern, or treatment goal"></textarea></label>
              <button class="btn-primary" type="submit"><i class="fas fa-calendar-check"></i> Request appointment</button>
            </div>
          </form>
          <aside class="card sidebar">
            <h3>Before your visit</h3>
            <ul class="list-check">
              <li><i class="fas fa-check-circle"></i> Bring previous X-rays or prescriptions if available.</li>
              <li><i class="fas fa-check-circle"></i> Tell us about medical conditions and allergies.</li>
              <li><i class="fas fa-check-circle"></i> Call directly for swelling, trauma, or severe pain.</li>
            </ul>
            <div class="info-row"><span>Phone</span><strong>+91 84604 83295</strong></div>
            <div class="info-row"><span>Morning</span><strong>9:30 AM - 1 PM</strong></div>
            <div class="info-row"><span>Evening</span><strong>4:30 PM - 8 PM</strong></div>
          </aside>
        </div>
      </section>
    </div>
  `
})
export class AppointmentComponent {
  private readonly whatsappNumber = '918460483295';

  appointment = {
    name: '',
    phone: '',
    email: '',
    date: '',
    service: 'General Dentistry',
    time: 'Morning',
    notes: ''
  };

  sendAppointmentToWhatsApp() {
    const message = [
      'Hello Bhavna Dental Care, I would like to book an appointment.',
      '',
      `Name: ${this.appointment.name || '-'}`,
      `Phone: ${this.appointment.phone || '-'}`,
      `Email: ${this.appointment.email || '-'}`,
      `Preferred date: ${this.appointment.date || '-'}`,
      `Preferred time: ${this.appointment.time || '-'}`,
      `Service: ${this.appointment.service || '-'}`,
      `Notes: ${this.appointment.notes || '-'}`
    ].join('\n');

    window.open(`https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  }
}
