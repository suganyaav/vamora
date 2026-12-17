
import { Component, computed, inject, resource } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductCardSkeletonComponent } from '../../components/product-card-skeleton/product-card-skeleton.component';
import { Meta, Title } from '@angular/platform-browser';
import { FooterComponent } from '../../components/footer/footer.component';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-women-clothing',
  standalone: true,
  imports: [
    ProductCardComponent,
    ProductCardSkeletonComponent,
    FooterComponent,
  ],
  template: `
    <div class="mt-28 pb-10 px-6">

      @if (isLoading()) {
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 mx-auto max-w-7xl gap-6"
        >
          @for (item of [1, 2, 3, 4]; track item) {
            <app-product-card-skeleton />
          }
        </div>
      } @else if (productsResource.error()) {
        <p class="text-center text-red-500 py-10">
          Unable to load women's clothing products.
        </p>
      } @else if (products().length === 0) {
        <p class="text-center text-gray-500 py-10">
          No products available in this category.
        </p>
      } @else {
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 mx-auto max-w-7xl gap-6"
        >
          @for (product of products(); track product.id) {
            <app-product-card [product]="product" />
          }
        </div>
      }

    </div>

    <app-footer />
  `,
})
export class WomenClothingComponent {

  private readonly apiService = inject(ApiService);

  constructor(
    private meta: Meta,
    private title: Title
  ) {
    this.title.setTitle("Women's Clothing | VAMORA");

    this.meta.updateTag({
      name: 'description',
      content: "Explore elegant women's clothing at VAMORA."
    });

    this.meta.updateTag({
      property: 'og:title',
      content: "Women's Clothing | VAMORA"
    });

    this.meta.updateTag({
      property: 'og:description',
      content: "Explore elegant women's clothing at VAMORA."
    });
  }

  private readonly productCategory = "Women's Clothing";

 /* productsResource = resource({
    loader: async () => {
      const response = await this.productService
        .getProductsByCategory(this.productCategory);

      return response;
    }
  });

  products = computed(() => this.productsResource.value() ?? []);

  isLoading = computed(() => this.productsResource.isLoading());
*/
   productsResource = resource({
      loader: () => this.apiService.getProducts(this.productCategory),
    });

    isLoading = computed(() => this.productsResource.isLoading());

     products = computed(() => this.productsResource.value() ?? []);
}
