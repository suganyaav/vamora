
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom, Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { ProductPage } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/api/products`;

  getProducts(
    page = 0,
    size = 10,
    sort = 'createdAt,desc'
  ): Observable<ProductPage> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', sort);

    return this.http.get<ProductPage>(
      this.apiUrl,
      { params }
    );
  }

  getProductById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getProductsByCategory(category: string): Promise<ProductPage> {
  return firstValueFrom(
    this.http.get<ProductPage>(
      `${this.apiUrl}/category/${encodeURIComponent(category)}`
    )
  );
}
}
