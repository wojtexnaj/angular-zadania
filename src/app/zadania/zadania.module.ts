import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZadaniaComponent } from './zadania.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  {
    path: '',
    component: ZadaniaComponent,
  },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes), FormsModule],
  declarations: [ZadaniaComponent],
  providers: [],
})
export class ZadaniaModule {}
