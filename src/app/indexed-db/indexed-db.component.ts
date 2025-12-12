import { Component, OnInit } from '@angular/core';
import { IndexedDbService } from './services/indexed-db.service';
import { Product } from './types/product.type';

@Component({
    selector: 'app-indexed-db',
    templateUrl: './indexed-db.component.html',
    styleUrls: ['./indexed-db.component.scss'],
    standalone: false
})
export class IndexedDBComponent implements OnInit {
  constructor(private db: IndexedDbService) {}
  protected addedProduct: Product | null = null;
  protected products: Product[] | null = null;
  protected countProducts = 0;

  public ngOnInit(): void {
    this.db.countProducts().then((v) => (this.countProducts = v));
    this.db.getProducts().then((v) => (this.products = v));
  }

  protected add(): void {
    let product = {
      id: Math.floor(Math.random() * 100) + 1,
      product_name: 'Laptop',
      price: 1000,
      product_description: 'High-performance laptop',
      category_id: 1,
    };

    this.db.addProduct(product).subscribe((e) => (this.addedProduct = e));
    this.db.getProducts().then((v) => (this.products = v));
    this.db.countProducts().then((v) => (this.countProducts = v));
  }

  protected clean(): void {
    this.db.clearProducts().then(() => {
      this.countProducts = 0;
      this.products = null;
      this.addedProduct = null;
    });
  }
}
