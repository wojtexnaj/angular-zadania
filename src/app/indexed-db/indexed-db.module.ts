import { NgModule } from '@angular/core';
import { IndexedDBComponent } from './indexed-db.component';
import { IndexedDbService } from './services/indexed-db.service';
import { RouterModule, Routes } from '@angular/router';
import { JsonPipe } from '@angular/common';

const routes: Routes = [
  {
    path: '',
    component: IndexedDBComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes), JsonPipe],
  declarations: [IndexedDBComponent],
  providers: [IndexedDbService],
})
export class IndexedDBModule {}
