import { Component, signal } from '@angular/core';
import { HeavyComponent } from './components/heavy/heavy.component';

@Component({
  selector: 'app-defer',
  templateUrl: './defer.component.html',
  styleUrl: './defer.component.scss',
  standalone: false,
})
export class DeferComponent {
  protected showHeavyComponent = signal(false);
}
