import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WebWorkersComponent } from './web-workers/web-workers.component';
import { IndexedDBComponent } from './indexed-db/indexed-db.component';

@NgModule({
  declarations: [
    AppComponent,
    WebWorkersComponent,
    IndexedDBComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
