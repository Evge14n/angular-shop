import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'shop-about',
    standalone: true,
    imports: [RouterLink],
    template: `
    <div class="about">
      <div class="container">
        <div class="about__hero">
          <span class="about__badge">🏢 Про компанію</span>
          <h1 class="about__title">Nova<span class="accent">Shop</span></h1>
          <p class="about__subtitle">Сучасний інтернет-магазин, побудований з любов'ю до деталей та найновіших технологій</p>
        </div>

        <div class="about__grid">
          <div class="about__card">
            <span class="about__card-icon">🎯</span>
            <h3>Наша місія</h3>
            <p>Забезпечити кожного клієнта якісними товарами за найкращими цінами з найшвидшою доставкою по Україні.</p>
          </div>
          <div class="about__card">
            <span class="about__card-icon">⚡</span>
            <h3>Технології</h3>
            <p>Angular 19, TypeScript, Signals, Standalone Components, SCSS, адаптивний дизайн, PWA-ready.</p>
          </div>
          <div class="about__card">
            <span class="about__card-icon">🌟</span>
            <h3>Переваги</h3>
            <p>Швидкий пошук, зручні фільтри, кошик з збереженням, адаптивність під будь-який пристрій.</p>
          </div>
        </div>

        <div class="about__tech">
          <h2>Стек технологій</h2>
          <div class="tech-grid">
            <div class="tech"><span>🅰️</span><span>Angular 19</span></div>
            <div class="tech"><span>📘</span><span>TypeScript</span></div>
            <div class="tech"><span>🎨</span><span>SCSS</span></div>
            <div class="tech"><span>📡</span><span>Signals</span></div>
            <div class="tech"><span>🧩</span><span>Standalone</span></div>
            <div class="tech"><span>📱</span><span>Responsive</span></div>
          </div>
        </div>

        <div class="about__cta">
          <h2>Готові до співпраці?</h2>
          <p>Зв'яжіться з нами для обговорення вашого проєкту</p>
          <a routerLink="/catalog" class="about__btn">Перейти до каталогу →</a>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .about { padding: 120px 0 0; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
    .about__hero { text-align: center; margin-bottom: 60px; }
    .about__badge { display: inline-block; background: rgba(99,102,241,.12); border: 1px solid rgba(99,102,241,.25); color: #a5b4fc; padding: 8px 20px; border-radius: 50px; font-size: .85rem; font-weight: 600; margin-bottom: 20px; }
    .about__title { color: #fff; font-size: 3rem; font-weight: 800; margin: 0 0 16px; }
    .accent { background: linear-gradient(135deg, #6366f1, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .about__subtitle { color: rgba(255,255,255,.5); font-size: 1.15rem; max-width: 500px; margin: 0 auto; line-height: 1.6; }
    .about__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 60px; }
    .about__card { background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06); border-radius: 20px; padding: 36px 28px; text-align: center; transition: all .3s; }
    .about__card:hover { transform: translateY(-4px); border-color: rgba(99,102,241,.2); }
    .about__card-icon { font-size: 2.5rem; display: block; margin-bottom: 16px; }
    .about__card h3 { color: #fff; font-size: 1.1rem; margin: 0 0 12px; }
    .about__card p { color: rgba(255,255,255,.45); font-size: .9rem; margin: 0; line-height: 1.6; }
    .about__tech { text-align: center; margin-bottom: 60px; }
    .about__tech h2 { color: #fff; font-size: 1.5rem; font-weight: 800; margin: 0 0 24px; }
    .tech-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
    .tech { background: rgba(255,255,255,.03); border: 1px solid rgba(255,255,255,.06); border-radius: 14px; padding: 20px; display: flex; flex-direction: column; align-items: center; gap: 8px; transition: all .3s; }
    .tech:hover { background: rgba(99,102,241,.08); transform: translateY(-2px); }
    .tech span:first-child { font-size: 1.5rem; }
    .tech span:last-child { color: rgba(255,255,255,.6); font-size: .8rem; font-weight: 600; }
    .about__cta { text-align: center; background: linear-gradient(135deg, rgba(99,102,241,.1), rgba(168,85,247,.1)); border: 1px solid rgba(99,102,241,.2); border-radius: 24px; padding: 60px 40px; }
    .about__cta h2 { color: #fff; font-size: 1.8rem; margin: 0 0 12px; }
    .about__cta p { color: rgba(255,255,255,.5); margin: 0 0 24px; }
    .about__btn { display: inline-block; background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 14px; font-weight: 700; transition: all .3s; }
    .about__btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(99,102,241,.4); }
    @media (max-width: 768px) {
      .about__grid { grid-template-columns: 1fr; }
      .tech-grid { grid-template-columns: repeat(3, 1fr); }
      .about__title { font-size: 2rem; }
    }
  `]
})
export class AboutComponent { }
