import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeferComponent } from './defer.component';
import { HeavyComponent } from './components/heavy/heavy.component';

const routes: Routes = [
  {
    path: '',
    component: DeferComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes), HeavyComponent],
  declarations: [DeferComponent],
  providers: [],
})
export class DeferModule {}
