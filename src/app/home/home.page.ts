import { Component } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { RestProvider } from '../providers/rest';
import { Product } from '../providers/models/group.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  public products: Product[] = [];
  public categories: any[] = [
    { name: 'Deportivas', icon: 'walk', color: 'linear-gradient(135deg, #1e3a5f 0%, #2c5282 100%)', count: 25 },
    { name: 'Casual', icon: 'happy', color: 'linear-gradient(135deg, #2d3748 0%, #4a5568 100%)', count: 18 },
    { name: 'Running', icon: 'fitness', color: 'linear-gradient(135deg, #2b6cb0 0%, #3182ce 100%)', count: 32 },
    { name: 'Retro', icon: 'time', color: 'linear-gradient(135deg, #4a5568 0%, #718096 100%)', count: 15 }
  ];

  constructor(
    private restProvider: RestProvider,
    private loadingCtrl: LoadingController
  ) {
    this.initializeProducts();
    // this.getProducts(); // Commented out to use local data
  }

  private initializeProducts() {
    this.products = [
      {
        id: 1,
        name: 'Nike Air Max',
        description: 'Zapatillas deportivas con amortiguación Air Max para máxima comodidad',
        price: 450000,
        category: 'Deportivas',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'
      },
      {
        id: 2,
        name: 'Adidas Ultraboost',
        description: 'Zapatillas running con tecnología Boost para rendimiento superior',
        price: 580000,
        category: 'Running',
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400'
      },
      {
        id: 3,
        name: 'Converse Chuck Taylor',
        description: 'Clásicas zapatillas de lona, perfectas para el uso diario',
        price: 250000,
        category: 'Casual',
        image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=400'
      },
      {
        id: 4,
        name: 'Puma Suede',
        description: 'Zapatillas retro con diseño icónico y comodidad moderna',
        price: 320000,
        category: 'Retro',
        image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400'
      }
    ];
  }

  getProducts() {
    const loader = this.loadingCtrl.create({
      message: 'Loading...'
    });

    loader.then(loading => {
      loading.present();
      this.restProvider
        .getProducts()
        .subscribe(
          (products: Product[]) => {
            this.products = products;
            loading.dismiss();
            console.warn("Products is: ", this.products);
          },
          (err: any) => {
            loading.dismiss();
            console.error(err);
          }
        );
    });
  }
}
