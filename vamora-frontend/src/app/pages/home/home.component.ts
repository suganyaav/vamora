
import { Component, inject, resource, computed, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';

import { ApiService } from '../../services/api.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductCardSkeletonComponent } from '../../components/product-card-skeleton/product-card-skeleton.component';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    ProductCardComponent,
    ProductCardSkeletonComponent,
  ],
  template: `
    <!-- HERO SECTION -->
    <section class="relative min-h-[580px] lg:min-h-[650px] flex items-center overflow-hidden bg-[#E8E1D6]">

      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=85"
        alt="VAMORA premium shopping collection"
        class="absolute inset-0 w-full h-full object-cover"
      />

      <div class="absolute inset-0 bg-black/35"></div>

      <div class="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 py-24">
        <div class="max-w-xl text-white">

          <p class="uppercase tracking-[0.35em] text-xs md:text-sm mb-6">
            Discover the VAMORA Collection
          </p>

          <h1 class="text-5xl md:text-7xl font-serif leading-tight">
            Elegance in
            <span class="block italic">Every Detail.</span>
          </h1>

          <p class="mt-6 text-sm md:text-base leading-7 text-white/85 max-w-md">
            Discover thoughtfully selected products that bring
            style, quality and inspiration into your everyday life.
          </p>

          <a
            routerLink="/"
            fragment="featured"
            class="inline-block mt-9 bg-[#F7F4EE] text-[#252521] px-9 py-4 text-xs tracking-[0.2em] font-semibold hover:bg-[#B69A68] hover:text-white transition-colors"
          >
            EXPLORE COLLECTION
          </a>

        </div>
      </div>
    </section>

    <!-- CATEGORY SECTION -->
    <section class="max-w-7xl mx-auto px-6 lg:px-8 py-20">

      <div class="text-center mb-12">
        <p class="text-[#B69A68] text-xs tracking-[0.3em] uppercase">
          Explore VAMORA
        </p>

        <h2 class="text-3xl md:text-4xl font-serif text-[#252521] mt-3">
          Shop by Category
        </h2>

        <p class="text-sm text-gray-500 mt-3">
          Find something special for every part of your life.
        </p>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

        <a routerLink="/women-clothing" class="group relative h-64 md:h-80 overflow-hidden bg-[#E8E1D6]">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80"
            alt="Women's collection"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-black/20"></div>
          <div class="absolute bottom-5 left-5 text-white">
            <h3 class="text-xl font-serif">Women</h3>
            <p class="text-xs tracking-widest mt-2">EXPLORE</p>
          </div>
        </a>

        <a routerLink="/men-clothing" class="group relative h-64 md:h-80 overflow-hidden bg-[#E8E1D6]">
          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80"
            alt="Men's collection"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-black/20"></div>
          <div class="absolute bottom-5 left-5 text-white">
            <h3 class="text-xl font-serif">Men</h3>
            <p class="text-xs tracking-widest mt-2">EXPLORE</p>
          </div>
        </a>

        <a routerLink="/jewelry" class="group relative h-64 md:h-80 overflow-hidden bg-[#E8E1D6]">
          <img
            src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80"
            alt="Jewelry collection"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-black/20"></div>
          <div class="absolute bottom-5 left-5 text-white">
            <h3 class="text-xl font-serif">Jewelry</h3>
            <p class="text-xs tracking-widest mt-2">EXPLORE</p>
          </div>
        </a>

        <a routerLink="/electronics" class="group relative h-64 md:h-80 overflow-hidden bg-[#E8E1D6]">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80"
            alt="Electronics collection"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-black/20"></div>
          <div class="absolute bottom-5 left-5 text-white">
            <h3 class="text-xl font-serif">Electronics</h3>
            <p class="text-xs tracking-widest mt-2">EXPLORE</p>
          </div>
        </a>

      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section id="featured" class="bg-[#F7F4EE] py-20">

      <div class="max-w-7xl mx-auto px-6 lg:px-8">

        <div class="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4">

          <div>
            <p class="text-[#B69A68] text-xs tracking-[0.3em] uppercase">
              Curated for you
            </p>

            <h2 class="text-3xl md:text-4xl font-serif text-[#252521] mt-3">
              Featured Products
            </h2>
          </div>

          <p class="text-sm text-gray-500">
            Discover our latest collection.
          </p>

        </div>

        @if (isLoading()) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            @for (item of [1, 2, 3, 4]; track item) {
              <app-product-card-skeleton />
            }
          </div>
        } @else if (productsResource.error()) {
          <p class="text-center py-12 text-red-600">
            Unable to load products. Please try again later.
          </p>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
            @for (product of productsResource.value() ?? []; track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        }

      </div>
    </section>

    <!-- BRAND MESSAGE -->
    <section class="max-w-4xl mx-auto px-6 py-24 text-center">

      <p class="text-[#B69A68] text-xs tracking-[0.3em] uppercase">
        The VAMORA Experience
      </p>

      <h2 class="text-3xl md:text-5xl font-serif text-[#252521] mt-5 leading-tight">
        More than shopping.
        <span class="italic">A way of living.</span>
      </h2>

      <p class="text-gray-500 text-sm md:text-base leading-8 mt-6 max-w-2xl mx-auto">
        From everyday essentials to distinctive finds,
        VAMORA brings together products designed to inspire
        your world.
      </p>

    </section>
  `,
})
export class HomeComponent {

  constructor(private meta: Meta, private title: Title) {
    this.title.setTitle('VAMORA | Discover Your World');

    this.meta.updateTag({
      name: 'description',
      content: 'Discover fashion, jewelry, electronics and more at VAMORA.',
    });

    this.meta.updateTag({
      property: 'og:title',
      content: 'VAMORA | Discover Your World',
    });

    this.meta.updateTag({
      property: 'og:description',
      content: 'Explore thoughtfully selected products at VAMORA.',
    });
  }

  private readonly apiService = inject(ApiService);

  productsResource = resource({
    loader: () => this.apiService.getProducts(),
  });

  isLoading = computed(() => this.productsResource.isLoading());

  errorEffect = effect(() => {
    const error = this.productsResource.error();

    if (error) {
      console.error('Product loading failed:', error);
    }
  });
}
