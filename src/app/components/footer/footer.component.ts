
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="bg-[#252521] text-[#F7F4EE] mt-16">
      <div class="max-w-7xl mx-auto px-6 py-14">

        <div class="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div class="md:col-span-2">
            <a routerLink="/" class="text-3xl font-serif tracking-[0.2em]">
              VAMORA
            </a>

            <p class="mt-5 text-sm text-[#D1C9BC] max-w-sm leading-7">
              Discover a world of timeless style, thoughtful design
              and exceptional products. Experience shopping differently
              with VAMORA.
            </p>
          </div>

          <div>
            <h3 class="font-semibold mb-5 tracking-wider">SHOP</h3>
            <ul class="space-y-3 text-sm text-[#D1C9BC]">
              <li><a routerLink="/" class="hover:text-white">All Products</a></li>
              <li><a routerLink="/men-clothing" class="hover:text-white">Men</a></li>
              <li><a routerLink="/women-clothing" class="hover:text-white">Women</a></li>
              <li><a routerLink="/jewelry" class="hover:text-white">Jewelry</a></li>
              <li><a routerLink="/electronics" class="hover:text-white">Electronics</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-5 tracking-wider">HELP</h3>
            <ul class="space-y-3 text-sm text-[#D1C9BC]">
              <li>Contact Us</li>
              <li>Shipping Information</li>
              <li>Returns & Refunds</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

        </div>

        <div class="border-t border-white/20 mt-12 pt-6 text-center">
          <p class="text-xs text-[#D1C9BC]">
            © {{ currentDate }} VAMORA. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  `,
})
export class FooterComponent {
  currentDate = new Date().getFullYear();
}
