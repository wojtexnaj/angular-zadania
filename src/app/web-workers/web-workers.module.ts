import { NgModule } from '@angular/core';
import { WebWorkersComponent } from './web-workers.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: WebWorkersComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations: [WebWorkersComponent],
  providers: [],
})
export class WebWorkersModule {}
