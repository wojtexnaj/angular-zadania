import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { IndexedDBModule } from './indexed-db/indexed-db.module';
import { APP_ROUTES } from './app-routes';
import { WebWorkersModule } from './web-workers/web-workers.module';
import { MyReactiveFormsModule } from './reactive-forms/reactive-forms.module';
import { SignalsModule } from './signals/signals.module';
import { NgZoneModule } from './ng-zone/ng-zone.module';
import { ZadaniaModule } from './zadania/zadania.module';
import { RxjsModule } from './rxjs/rxjs.module';

const routes: Routes = [
  {
    path: APP_ROUTES.INDEXED_DB,
    loadChildren: (): Promise<typeof IndexedDBModule> =>
      import('./indexed-db/indexed-db.module').then((m) => m.IndexedDBModule),
  },
  {
    path: APP_ROUTES.WEB_WORKERS,
    loadChildren: (): Promise<typeof WebWorkersModule> =>
      import('./web-workers/web-workers.module').then(
        (m) => m.WebWorkersModule
      ),
  },
  {
    path: APP_ROUTES.REACTIVE_FORMS,
    loadChildren: (): Promise<typeof MyReactiveFormsModule> =>
      import('./reactive-forms/reactive-forms.module').then(
        (m) => m.MyReactiveFormsModule
      ),
  },
  {
    path: APP_ROUTES.SIGNALS,
    loadChildren: (): Promise<typeof SignalsModule> =>
      import('./signals/signals.module').then((m) => m.SignalsModule),
  },
  {
    path: APP_ROUTES.NG_ZONE,
    loadChildren: (): Promise<typeof NgZoneModule> =>
      import('./ng-zone/ng-zone.module').then((m) => m.NgZoneModule),
  },
  {
    path: APP_ROUTES.ZADANIA,
    loadChildren: (): Promise<typeof ZadaniaModule> =>
      import('./zadania/zadania.module').then((m) => m.ZadaniaModule),
  },
  {
    path: APP_ROUTES.RXJS,
    loadChildren: (): Promise<typeof RxjsModule> =>
      import('./rxjs/rxjs.module').then((m) => m.RxjsModule),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
