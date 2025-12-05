import { Injectable } from '@angular/core';
import { openDB, IDBPDatabase } from 'idb';
import { from, Observable } from 'rxjs';
import { Product } from '../types/product.type';

@Injectable({
  providedIn: 'root',
})
export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase>;

  constructor() {
    this.dbPromise = openDB('AnyCatalogDB', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('products')) {
          db.createObjectStore('products', { keyPath: 'id' });
        }
      },
    });
    console.log('IndexedDB initialized', this.dbPromise);
  }

  public addProduct(something: Product): Observable<Product> {
    return from(
      this.dbPromise.then(async (db) => {
        const tx = db.transaction('products', 'readwrite');
        const store = tx.objectStore('products');
        await store.add(something);
        await tx.done;
        return something;
      })
    );
  }

  async clearProducts(): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction('products', 'readwrite');
    await tx.store.clear();
    await tx.done;
  }
}
