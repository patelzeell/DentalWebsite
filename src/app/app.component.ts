import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavbarComponent, RouterLink, RouterOutlet],
  template: `
    <app-navbar />
    <main class="site-main">
      <router-outlet />
    </main>
    <a
      class="whatsapp-float"
      href="https://wa.me/918460483295?text=Hello%20Bhavna%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener"
      aria-label="Chat with Bhavna Dental Care on WhatsApp"
    >
      <span class="whatsapp-icon"><i class="fab fa-whatsapp"></i></span>
      <span class="whatsapp-text">Chat Now</span>
    </a>
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a routerLink="/home" class="footer-brand">
            <img src="assets/bhavna-logo-cropped.jpeg" alt="Bhavna Dental Care logo">
            <span>Bhavna Dental Care</span>
          </a>
          <p>Modern family dentistry with preventive care, cosmetic treatments, implants, and emergency support in one calm blue-and-white clinic experience.</p>
        </div>
        <div>
          <h3>Clinic Hours</h3>
          <p>9:30 AM - 1:00 PM</p>
          <p>4:30 PM - 8:00 PM</p>
        </div>
        <div>
          <h3>Contact</h3>
          <p>+91 84604 83295</p>
          <p>bhavnacare9@gmail.com</p>
          <p>101, 1st Floor, Shree Imperial, Vijayrajnagar, Bhavnagar - 364003</p>
        </div>
      </div>
      <div class="footer-bottom">Copyright 2026 Bhavna Dental Care. All rights reserved.</div>
    </footer>
  `
})
export class AppComponent {}
