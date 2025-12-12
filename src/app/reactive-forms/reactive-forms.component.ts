import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';

@Component({
    selector: 'app-reactive-forms',
    templateUrl: './reactive-forms.component.html',
    styleUrl: './reactive-forms.component.scss',
    standalone: false
})
export class ReactiveFormsComponent {
  constructor(private fb: FormBuilder) {}

  protected profileForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    myField: [''],
    phones: this.fb.array([]),
  });

  protected profileData$ = this.profileForm?.valueChanges;

  protected get phones(): FormArray<FormControl<unknown>> {
    return this.profileForm.get('phones') as FormArray<FormControl<unknown>>;
  }

  protected onSubmit(): void {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
    }
  }

  protected addPhone(): void {
    this.phones?.push(
      this.fb.control('', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(8),
      ])
    );
  }
  protected removePhone(i: number): void {
    this.phones.removeAt(i);
  }
}
