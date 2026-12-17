
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faCartShopping,
  faBars,
  faHeart,
  faMagnifyingGlass,
  faUser,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { ShoppingCartLocalStorageService } from '../../services/shopping-cart-local-storage.service';

@Component({
  selector: 'app-header',
  imports: [FontAwesomeModule, RouterLink, RouterLinkActive],
  template: `
    <header class="fixed top-0 left-0 w-full z-50 bg-[#F7F4EE]/95 backdrop-blur-md border-b border-[#E8E1D6]">
      <div class="max-w-7xl mx-auto px-5 lg:px-8">

        <div class="h-20 flex items-center justify-between">

          <!-- Brand -->
          <a routerLink="/" class="text-2xl md:text-3xl font-serif tracking-[0.18em] text-[#252521]">
            VAMORA
          </a>

          <!-- Desktop navigation -->
          <nav class="hidden lg:flex items-center gap-8 text-sm tracking-wide text-[#252521]">
            <a routerLink="/" routerLinkActive="text-[#B69A68]"
              [routerLinkActiveOptions]="{ exact: true }">
              NEW ARRIVALS
            </a>

            <a routerLink="/women-clothing" routerLinkActive="text-[#B69A68]">
              WOMEN
            </a>

            <a routerLink="/men-clothing" routerLinkActive="text-[#B69A68]">
              MEN
            </a>

            <a routerLink="/jewelry" routerLinkActive="text-[#B69A68]">
              JEWELRY
            </a>

            <a routerLink="/electronics" routerLinkActive="text-[#B69A68]">
              ELECTRONICS
            </a>
          </nav>

          <!-- Desktop actions -->
          <div class="hidden lg:flex items-center gap-6 text-[#252521]">

            <button aria-label="Search" class="hover:text-[#B69A68]">
              <fa-icon [icon]="faMagnifyingGlass"></fa-icon>
            </button>

            <a routerLink="/favorite-items" aria-label="Wishlist"
              class="hover:text-[#B69A68]">
              <fa-icon [icon]="faHeart"></fa-icon>
            </a>

            <a routerLink="/shopping-cart" aria-label="Shopping cart"
              class="relative hover:text-[#B69A68]">
              <fa-icon [icon]="faCartShopping"></fa-icon>

              @if (cartItemQuantity() > 0) {
                <span class="absolute -top-3 -right-3 bg-[#B69A68] text-white text-[10px] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                  {{ cartItemQuantity() }}
                </span>
              }
            </a>

          </div>
          <div class="relative">
  <button
    type="button"
    aria-label="Account menu"
    (click)="toggleAccountMenu()"
    class="hover:text-[#B69A68] transition-colors"
  >
    <fa-icon [icon]="faUser"></fa-icon>
  </button>

  @if (accountMenuOpen()) {
    <div class="absolute right-0 top-10 w-44 bg-white shadow-lg border border-[#E8E1D6] z-50">

      <a
        routerLink="/login"
        (click)="closeAccountMenu()"
        class="block px-5 py-3 text-sm hover:bg-[#F7F4EE]"
      >
        Sign In
      </a>

      <a
        routerLink="/register"
        (click)="closeAccountMenu()"
        class="block px-5 py-3 text-sm hover:bg-[#F7F4EE]"
      >
        Create Account
      </a>

    </div>
  }
</div>

          <!-- Mobile menu button -->
          <button
            class="lg:hidden text-xl text-[#252521]"
            (click)="toggleMobileMenu()"
            aria-label="Toggle navigation menu">
            <fa-icon [icon]="mobileMenuOpen() ? faXmark : faBars"></fa-icon>
          </button>

        </div>

        <!-- Mobile navigation -->
        @if (mobileMenuOpen()) {
          <nav class="lg:hidden border-t border-[#E8E1D6] py-5 flex flex-col gap-5 text-sm tracking-wide text-[#252521]">

            <a routerLink="/" (click)="closeMobileMenu()">NEW ARRIVALS</a>
            <a routerLink="/women-clothing" (click)="closeMobileMenu()">WOMEN</a>
            <a routerLink="/men-clothing" (click)="closeMobileMenu()">MEN</a>
            <a routerLink="/jewelry" (click)="closeMobileMenu()">JEWELRY</a>
            <a routerLink="/electronics" (click)="closeMobileMenu()">ELECTRONICS</a>
            <a routerLink="/favorite-items" (click)="closeMobileMenu()">WISHLIST</a>
            <a routerLink="/shopping-cart" (click)="closeMobileMenu()">
              CART ({{ cartItemQuantity() }})
            </a>

          </nav>
        }

      </div>
    </header>
  `,
})
export class HeaderComponent {
  private readonly shoppingCartLocalStorageService = inject(
    ShoppingCartLocalStorageService
  );

  faCartShopping = faCartShopping;
  faBars = faBars;
  faXmark = faXmark;
  faHeart = faHeart;
  faMagnifyingGlass = faMagnifyingGlass;
  faUser = faUser;

  mobileMenuOpen = signal(false);

  cartItemQuantity = computed(() =>
    this.shoppingCartLocalStorageService.cartItemQuantity()
  );

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(open => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
  accountMenuOpen = signal(false);

toggleAccountMenu(): void {
  this.accountMenuOpen.update(value => !value);
}

closeAccountMenu(): void {
  this.accountMenuOpen.set(false);
}
}
