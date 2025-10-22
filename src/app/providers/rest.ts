import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from './models/group.model';

@Injectable({
  providedIn: 'root'
})
export class RestProvider {
  private apiUrl = 'http://localhost:3000';

  constructor(public http: HttpClient) {
    console.log('Hello RestProvider Provider');
  }

  public getProducts(): Observable<Product[]> {
    return this.http
      .get(`${this.apiUrl}/products`)
      .pipe(
        map((response: any) => {
          if (Array.isArray(response)) {
            return response.map(item => new Product(item));
          }
          console.error('Response is not an array:', response);
          return [];
        }),
        catchError(error => {
          console.error('Error fetching products:', error);
          throw error;
        })
      );
  }
}
