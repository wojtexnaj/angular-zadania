import { Component, computed, effect, signal } from '@angular/core';

@Component({
    selector: 'app-signals',
    templateUrl: './signals.component.html',
    styleUrl: './signals.component.scss',
    standalone: false
})
export class SignalsComponent {
  protected readonly initialNumber = signal(
    Math.floor(Math.random() * 100) + 1
  );
  protected generatedNumber = signal(0);
  protected readonly numbersAdded = computed(
    () => this.initialNumber() + this.generatedNumber()
  );

  protected generateNumber(): void {
    this.generatedNumber.set(Math.floor(Math.random() * 100) + 1);
  }

  protected updateInitialNumber(add?: boolean): void {
    this.initialNumber.update((number) => (add ? number + 2 : number - 2));
  }

  private countChangeEffect = effect(() => {
    console.log('Number added ', this.numbersAdded());
  });
}
