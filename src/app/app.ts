import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CartSidebarComponent } from './components/cart-sidebar/cart-sidebar.component';

@Component({
  selector: 'shop-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CartSidebarComponent],
  template: `
    <shop-header />
    <main>
      <router-outlet />
    </main>
    <shop-footer />
    <shop-cart-sidebar />
  `,
  styles: [`
    main {
      min-height: 100vh;
    }
  `]
})
export class App { }
