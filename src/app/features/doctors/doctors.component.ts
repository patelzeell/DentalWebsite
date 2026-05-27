import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  styles: [`
    .doctor-hero {
      background: linear-gradient(135deg, #175d99 0%, #2f7fbd 52%, #78d4df 120%);
      color: #fff;
      padding: 72px 0 86px;
    }

    .doctor-hero-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.78fr);
      gap: 56px;
      align-items: center;
    }

    .trust-lines {
      display: grid;
      gap: 22px;
      margin-bottom: 34px;
      font-size: 21px;
      font-weight: 700;
    }

    .trust-lines span {
      display: inline-flex;
      align-items: center;
      gap: 12px;
    }

    .trust-lines i { color: #b9edf2; }
    .trust-lines .star { color: #ffe066; }

    h1 {
      font-family: var(--font-heading);
      font-size: clamp(46px, 6vw, 76px);
      line-height: 1;
      margin: 0 0 14px;
      color: #fff;
    }

    .clinic-name {
      font-size: 24px;
      font-weight: 800;
      margin: 0 0 16px;
    }

    .doctor-intro {
      max-width: 780px;
      font-size: 20px;
      line-height: 1.65;
      margin: 0 0 30px;
      color: rgba(255, 255, 255, 0.92);
    }

    .doctor-highlight {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      width: min(100%, 745px);
      border: 1px solid rgba(255, 255, 255, 0.55);
      border-radius: var(--radius-md);
      padding: 20px 22px;
      margin-bottom: 28px;
      background: rgba(255, 255, 255, 0.11);
      font-size: 24px;
      font-weight: 800;
    }

    .hero-checks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 13px 26px;
      max-width: 700px;
      margin-bottom: 34px;
      font-size: 17px;
      font-weight: 700;
    }

    .hero-checks span {
      display: inline-flex;
      gap: 10px;
      align-items: center;
    }

    .doctor-actions {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
    }

    .doctor-actions .btn-primary {
      background: #fff;
      color: var(--primary-dark);
    }

    .doctor-actions .btn-outline {
      background: transparent;
      color: #fff;
      border-color: rgba(255,255,255,0.7);
    }

    .doctor-photo-card {
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 28px 80px rgba(10, 42, 70, 0.32);
      background: #fff;
      border: 10px solid rgba(255,255,255,0.2);
    }

    .doctor-photo-card img {
      width: 100%;
      height: 620px;
      object-fit: cover;
      object-position: center top;
    }

    .doctor-profile-section {
      padding: 82px 0;
      background: #fff;
    }

    .credential-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      margin-top: -122px;
      margin-bottom: 70px;
      position: relative;
      z-index: 2;
    }

    .credential-strip .card {
      min-height: 136px;
    }

    @media (max-width: 980px) {
      .doctor-hero-grid { grid-template-columns: 1fr; }
      .doctor-photo-card img { height: 520px; }
      .credential-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: -62px; }
    }

    @media (max-width: 640px) {
      .doctor-hero { padding: 52px 0 68px; }
      .trust-lines { font-size: 17px; }
      .doctor-highlight { font-size: 19px; }
      .hero-checks, .credential-strip { grid-template-columns: 1fr; }
      .doctor-photo-card img { height: 430px; }
      .doctor-actions a { width: 100%; }
    }
  `],
  template: `
    <div class="page">
      <section class="doctor-hero">
        <div class="container doctor-hero-grid">
          <div>
            <div class="trust-lines">
              <span><i class="fas fa-star star"></i> 4.9 rating from happy dental patients</span>
              <span><i class="fas fa-circle-check"></i> Dental registration verified</span>
            </div>

            <h1>Dr. Chandani Joshi Vyas</h1>
            <p class="clinic-name">Bhavna Dental Care</p>
            <p class="doctor-intro">
              BDS, MDS Prosthodontist, dedicated to comfortable, ethical and detail-focused dental care with treatment planning
              for tooth replacement, crowns, bridges, smile correction, restorative care and long-term oral rehabilitation.
            </p>

            <div class="doctor-highlight">
              <i class="fas fa-award"></i>
              BDS, MDS - Prosthodontist
            </div>

            <div class="hero-checks">
              <span><i class="fas fa-check-circle"></i> Prosthodontic Care</span>
              <span><i class="fas fa-check-circle"></i> Crowns and Bridges</span>
              <span><i class="fas fa-check-circle"></i> Smile Design Guidance</span>
              <span><i class="fas fa-check-circle"></i> Tooth Replacement Planning</span>
            </div>

            <div class="doctor-actions">
              <a routerLink="/appointment" class="btn-primary"><i class="fas fa-calendar-check"></i> Book Appointment</a>
              <a routerLink="/contact" class="btn-outline"><i class="fas fa-phone"></i> Call Clinic</a>
            </div>
          </div>

          <div class="doctor-photo-card">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85" alt="Dr. Chandani Joshi Vyas">
          </div>
        </div>
      </section>

      <section class="doctor-profile-section">
        <div class="container">
          <div class="credential-strip">
            <article class="card" *ngFor="let item of credentials">
              <span class="icon-box"><i [class]="item.icon"></i></span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </article>
          </div>

          <div class="split">
            <div>
              <span class="eyebrow">About Doctor</span>
              <h2 class="section-title">Clear explanations, gentle treatment and practical long-term dental plans.</h2>
              <p class="section-subtitle">
                Dr. Chandani Joshi Vyas focuses on understanding the patient’s concern first, then explaining diagnosis,
                treatment options, timelines and prevention steps in simple language.
              </p>
              <ul class="list-check">
                <li><i class="fas fa-check-circle"></i> Prosthodontic planning for crowns, bridges and tooth replacement.</li>
                <li><i class="fas fa-check-circle"></i> Tooth-colored restorations, smile correction and gum care.</li>
                <li><i class="fas fa-check-circle"></i> Calm appointment flow with clear treatment options.</li>
                <li><i class="fas fa-check-circle"></i> Transparent next steps before treatment begins.</li>
              </ul>
            </div>
            <div class="card">
              <h3>Clinical Focus</h3>
              <div class="info-row"><span>Doctor</span><strong>Dr. Chandani Joshi Vyas</strong></div>
              <div class="info-row"><span>Qualification</span><strong>BDS, MDS</strong></div>
              <div class="info-row"><span>Speciality</span><strong>Prosthodontist</strong></div>
              <div class="info-row"><span>Clinic</span><strong>Bhavna Dental Care</strong></div>
              <div class="info-row"><span>Phone</span><strong>+91 84604 83295</strong></div>
              <div class="info-row"><span>Hours</span><strong>9:30 AM - 1 PM, 4:30 PM - 8 PM</strong></div>
              <a routerLink="/appointment" class="btn-primary" style="width:100%;margin-top:22px;">Book consultation</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `
})
export class DoctorsComponent {
  credentials = [
    { icon: 'fas fa-user-doctor', title: 'BDS, MDS', text: 'Qualified prosthodontic care by Dr. Chandani Joshi Vyas.' },
    { icon: 'fas fa-tooth', title: 'Prosthodontist', text: 'Focused care for crowns, bridges, dentures, smile rehabilitation and tooth replacement.' },
    { icon: 'fas fa-location-dot', title: 'Bhavnagar clinic', text: '101, 1st Floor, Shree Imperial, Vijayrajnagar, Bhavnagar.' },
    { icon: 'fas fa-clock', title: 'Clinic timings', text: '9:30 AM - 1 PM and 4:30 PM - 8 PM.' }
  ];
}
