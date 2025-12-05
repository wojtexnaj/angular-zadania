import { Component } from '@angular/core';
import { IndexedDbService } from './services/indexed-db.service';

@Component({
  selector: 'app-indexed-db',
  templateUrl: './indexed-db.component.html',
  styleUrls: ['./indexed-db.component.scss'],
})
export class IndexedDBComponent {
  constructor(private db: IndexedDbService) {}

  protected add(): void {
    let product = {
      id: 1,
      product_name: 'Laptop',
      price: 1000,
      product_description: 'High-performance laptop',
      category_id: 1,
    };

    this.db.addProduct(product);
  }
  protected clean(): void {
    this.db.clearProducts();
  }
}
