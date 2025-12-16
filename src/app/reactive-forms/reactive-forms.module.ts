import { NgModule } from '@angular/core';
import { ReactiveFormsComponent } from './reactive-forms.component';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { CustomInputComponent } from './components/custom-input/custom-input.component';

const routes: Routes = [
  {
    path: '',
    component: ReactiveFormsComponent,
  },
];

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
  declarations: [ReactiveFormsComponent, CustomInputComponent],
  providers: [],
})
export class MyReactiveFormsModule {}
