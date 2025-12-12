import { NgModule } from '@angular/core';
import { ReactiveFormsComponent } from './reactive-forms.component';
import { CustomInputComponent } from './components/custom-input/custom-input.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AsyncPipe } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: ReactiveFormsComponent,
  },
];

@NgModule({
  imports: [ReactiveFormsModule, AsyncPipe, RouterModule.forChild(routes)],
  declarations: [ReactiveFormsComponent, CustomInputComponent],
  providers: [],
})
export class MyReactiveFormsModule {}
