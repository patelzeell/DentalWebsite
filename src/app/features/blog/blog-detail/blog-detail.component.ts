import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

const POSTS: Record<string, { title: string; category: string; image: string; paragraphs: string[]; }> = {
  'when-to-book-cleaning': {
    title: 'How often should you book a dental cleaning?',
    category: 'Prevention',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=80',
    paragraphs: ['Most patients benefit from a professional cleaning every six months, but gum disease, braces, implants, smoking, diabetes, or heavy tartar may require shorter intervals.', 'A cleaning removes hardened deposits that brushing cannot remove at home. It also gives your dentist a chance to catch cavities, gum inflammation, cracked fillings, and bite issues early.']
  },
  'tooth-pain-warning-signs': {
    title: 'Tooth pain warning signs you should not ignore',
    category: 'Emergency',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80',
    paragraphs: ['Pain that wakes you up, swelling, fever, pain on biting, or sensitivity that lingers after hot and cold drinks can point to a deeper infection or cracked tooth.', 'Early treatment is usually simpler. Waiting can turn a small cavity into a root canal, extraction, or emergency swelling problem.']
  },
  'whitening-vs-veneers': {
    title: 'Whitening, bonding, or veneers: what fits your smile?',
    category: 'Cosmetic',
    image: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1100&q=80',
    paragraphs: ['Whitening improves color, bonding repairs small chips and gaps, and veneers can change shape, color, and proportion more dramatically.', 'The right option depends on enamel health, bite, existing fillings, smile goals, and how much tooth structure should be preserved.']
  }
};

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">{{ post().category }}</span>
          <h1>{{ post().title }}</h1>
          <p>Dental education from the Bhavna Dental Care team.</p>
        </div>
      </section>
      <section class="section">
        <div class="container detail-layout">
          <article class="card">
            <img [src]="post().image" [alt]="post().title" style="width:100%;height:380px;object-fit:cover;border-radius:8px;margin-bottom:26px;">
            <p *ngFor="let para of post().paragraphs" style="color:var(--muted);font-size:18px;line-height:1.8;margin:0 0 18px;">{{ para }}</p>
          </article>
          <aside class="card sidebar">
            <h3>Need personal advice?</h3>
            <p style="color:var(--muted);line-height:1.65;">A blog cannot replace an exam. Book a visit if you have pain, swelling, bleeding gums, or a broken tooth.</p>
            <a routerLink="/appointment" class="btn-primary" style="width:100%;margin-top:18px;">Book appointment</a>
            <a routerLink="/blog" class="btn-outline" style="width:100%;margin-top:12px;">Back to blog</a>
          </aside>
        </div>
      </section>
    </div>
  `
})
export class BlogDetailComponent {
  private route = inject(ActivatedRoute);
  post = computed(() => POSTS[this.route.snapshot.paramMap.get('slug') || ''] || POSTS['when-to-book-cleaning']);
}
