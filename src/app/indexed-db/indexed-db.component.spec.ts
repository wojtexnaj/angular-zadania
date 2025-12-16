// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { IndexedDBComponent } from './indexed-db.component';

// describe('IndexedDBComponent', () => {
//   let component: IndexedDBComponent;
//   let fixture: ComponentFixture<IndexedDBComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [ IndexedDBComponent ]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(IndexedDBComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

// Przejdź do głównej zawartościUłatwienia dostępu – pomoc
// Opinia o ułatwieniach dostępu
// Tryb AI
// Wszystko
// Grafika
// Wideo
// Wiadomości
// Więcej

// napisz testy do podanego kodu
// Możesz pomóc mi napisać testy, podając kod, który mam przetestować. Bez kodu nie mogę wygenerować odpowiednich przypadków testowych ani ich implementacji.
// Gdy podasz kod, proszę o sprecyzowanie:
// Język programowania (np. Python, Java, JavaScript, C#, etc.).
// Jakie frameworki/biblioteki testowe preferujesz (np. unittest, pytest, mocha, Junit).
// W odpowiedzi otrzymasz:
// Zestaw przypadków testowych (scenariuszy).
// Gotowy do uruchomienia kod testów.
// Odpowiedzi wygenerowane przez AI mogą zawierać błędy. Więcej informacji

// import { Component, OnInit } from '@angular/core';
// import { IndexedDbService } from './services/indexed-db.service';
// import { Product } from './types/product.type';

// @Component({
//     selector: 'app-indexed-db',
//     templateUrl: './indexed-db.component.html',
//     styleUrls: ['./indexed-db.component.scss'],
//     standalone: false
// })
// export class IndexedDBComponent implements OnInit {
//   constructor(private db: IndexedDbService) {}
//   protected addedProduct: Product | null = null;
//   protected products: Product[] | null = null;
//   protected countProducts = 0;

//   public ngOnInit(): void {
//     this.db.countProducts().then((v) => (this.countProducts = v));
//     this.db.getProducts().then((v) => (this.products = v));
//   }

//   protected add(): void {
//     let product = {
//       id: Math.floor(Math.random() * 100) + 1,
//       product_name: 'Laptop',
//       price: 1000,
//       product_description: 'High-performance laptop',
//       category_id: 1,
//     };

//     this.db.addProduct(product).subscribe((e) => (this.addedProduct = e));
//     this.db.getProducts().then((v) => (this.products = v));
//     this.db.countProducts().then((v) => (this.countProducts = v));
//   }

//   protected clean(): void {
//     this.db.clearProducts().then(() => {
//       this.countProducts = 0;
//       this.products = null;
//       this.addedProduct = null;
//     });
//   }
// }

import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { IndexedDBComponent } from './indexed-db.component';
import { IndexedDbService } from './services/indexed-db.service';
import { Product } from './types/product.type';
import { of, throwError } from 'rxjs';

describe('IndexedDBComponent', () => {
  let component: IndexedDBComponent;
  let fixture: ComponentFixture<IndexedDBComponent>;
  let mockIndexedDbService: jasmine.SpyObj<IndexedDbService>;

  const mockProducts: Product[] = [
    {
      id: 1,
      product_name: 'Test Product 1',
      price: 10,
      product_description: 'Desc 1',
      category_id: 1,
    },
    {
      id: 2,
      product_name: 'Test Product 2',
      price: 20,
      product_description: 'Desc 2',
      category_id: 2,
    },
  ];
  const mockProductToAdd: Product = {
    id: 99,
    product_name: 'Laptop',
    price: 1000,
    product_description: 'High-performance laptop',
    category_id: 1,
  };

  beforeEach(async () => {
    // Utworzenie mocka (atrapy) usługi IndexedDbService za pomocą Jasmine
    mockIndexedDbService = jasmine.createSpyObj('IndexedDbService', [
      'countProducts',
      'getProducts',
      'addProduct',
      'clearProducts',
    ]);

    await TestBed.configureTestingModule({
      providers: [
        IndexedDBComponent,
        { provide: IndexedDbService, useValue: mockIndexedDbService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockIndexedDbService.countProducts.and.returnValue(Promise.resolve(2));
    mockIndexedDbService.getProducts.and.returnValue(
      Promise.resolve(mockProducts)
    );
    mockIndexedDbService.addProduct.and.returnValue(of(mockProductToAdd));
    mockIndexedDbService.clearProducts.and.returnValue(
      Promise.resolve(undefined)
    );

    fixture = TestBed.createComponent(IndexedDBComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should load products and count on initialization', fakeAsync(() => {
      fixture.detectChanges();
      tick();

      expect(mockIndexedDbService.countProducts).toHaveBeenCalledTimes(1);
      expect(mockIndexedDbService.getProducts).toHaveBeenCalledTimes(1);
      expect(component['countProducts']).toBe(2);
      expect(component['products']).toEqual(mockProducts);
    }));

    it('should handle errors during ngOnInit (optional error handling test)', fakeAsync(() => {
      mockIndexedDbService.getProducts.and.returnValue(
        Promise.reject('DB Error')
      );
      fixture.detectChanges();
      tick();

      expect(component['products']).toBeNull();
    }));
  });

  describe('add', () => {
    it('should add a product and refresh the lists', fakeAsync(() => {
      const updatedProducts = [...mockProducts, mockProductToAdd];
      mockIndexedDbService.getProducts.and.returnValue(
        Promise.resolve(updatedProducts)
      );
      mockIndexedDbService.countProducts.and.returnValue(Promise.resolve(3));
      component['products'] = mockProducts;
      component['countProducts'] = 2;
      component['add']();
      tick();
      tick();

      expect(mockIndexedDbService.addProduct).toHaveBeenCalledTimes(1);
      expect(component['addedProduct']).toEqual(mockProductToAdd);

      expect(component['products']).toEqual(updatedProducts);
      expect(component['countProducts']).toBe(3);
    }));

    it('should set addedProduct even if refreshing lists fails', fakeAsync(() => {
      mockIndexedDbService.getProducts.and.returnValue(
        Promise.reject('Refresh Error')
      );

      component['add']();
      tick();
      tick();

      expect(component['addedProduct']).toEqual(mockProductToAdd);
      expect(component['products']).toBeNull();
    }));
  });

  describe('clean', () => {
    it('should clear all products and reset component state', fakeAsync(() => {
      component['products'] = mockProducts;
      component['countProducts'] = 2;
      component['addedProduct'] = mockProductToAdd;

      component['clean']();
      tick();

      expect(mockIndexedDbService.clearProducts).toHaveBeenCalledTimes(1);
      expect(component['countProducts']).toBe(0);
      expect(component['products']).toBeNull();
      expect(component['addedProduct']).toBeNull();
    }));
  });
});
