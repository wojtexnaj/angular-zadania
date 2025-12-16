import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-heavy',
  templateUrl: './heavy.component.html',
  styleUrl: './heavy.component.scss',
  imports: [CommonModule],
  standalone: true,
})
export class HeavyComponent {}
