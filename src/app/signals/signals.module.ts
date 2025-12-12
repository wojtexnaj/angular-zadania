import { NgModule } from '@angular/core';
import { SignalsComponent } from './signals.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: SignalsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations: [SignalsComponent],
  providers: [],
})
export class SignalsModule {}
