import { Component, NgZone } from '@angular/core';

@Component({
    selector: 'app-ng-zone',
    templateUrl: './ng-zone.component.html',
    styleUrl: './ng-zone.component.scss',
    standalone: false
})
export class NgZoneComponent {
  protected counter = 0;
  constructor(private ngZone: NgZone) {}

  protected startHeavyTask() {
    this.ngZone.runOutsideAngular(() => {
      setInterval(() => {
        this.counter++;
        // UI (widok) NIE zaktualizuje się automatycznie
        console.log('Counter (outside zone): ' + this.counter);

        // Jeśli w pewnym momencie chcesz ZMUSIĆ Angulara do aktualizacji widoku,
        // musisz użyć ChangeDetectorRef lub ApplicationRef.tick()
        // Albo wrócić do strefy Angulara używając ngZone.run()
        if (this.counter % 10 === 0) {
          // this.ngZone.run(() => {
          //   // Ten kod zaktualizuje widok
          //   console.log('Wrócono do Angular Zone, UI zaktualizowane.');
          // });
        }
      }, 1000);
    });
  }

  protected stopHeavyTask(): void {
    this.ngZone.run(() => {
      // Ten kod zaktualizuje widok
      console.log('Wrócono do Angular Zone, UI zaktualizowane.');
    });
  }
}
