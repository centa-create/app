export class Product {
  id: number = 0;
  name: string = '';
  description: string = '';
  price: number = 0;
  image: string = '';
  category: string = '';

  constructor(values: Object = {}) {
    Object.assign(this, values);
  }
}