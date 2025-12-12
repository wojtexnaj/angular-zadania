import { Injectable } from '@angular/core';
import { openDB, IDBPDatabase } from 'idb';
import { from, Observable } from 'rxjs';
import { Product } from '../types/product.type';

@Injectable()
export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase>;

  constructor() {
    this.dbPromise = openDB('ProductCatalogDB', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('products')) {
          db.createObjectStore('products', { keyPath: 'id' });
        }
      },
    });
    console.log('IndexedDB initialized', this.dbPromise);
  }

  public addProduct(product: Product): Observable<Product> {
    return from(
      this.dbPromise.then(async (db) => {
        const tx = db.transaction('products', 'readwrite');
        const store = tx.objectStore('products');
        await store.add(product);
        await tx.done;
        return product;
      })
    );
  }

  async addProducts(products: Product[]): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction('products', 'readwrite');
    for (const p of products) {
      tx.store.put(p);
    }
    await tx.done;
  }

  async countProducts(): Promise<number> {
    const db = await this.dbPromise;
    const count = db.count('products');
    return count;
  }

  async getProducts(): Promise<Product[]> {
    const db = await this.dbPromise;
    const products = db.getAll('products');
    return products;
  }

  async clearProducts(): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction('products', 'readwrite');
    await tx.store.clear();
    await tx.done;
  }
}
