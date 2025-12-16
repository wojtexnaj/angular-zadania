import { Component } from '@angular/core';
import { APP_ROUTES } from './app-routes';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false,
})
export class AppComponent {
  protected readonly APP_ROUTES_VALUES = Object.values(APP_ROUTES);
}
