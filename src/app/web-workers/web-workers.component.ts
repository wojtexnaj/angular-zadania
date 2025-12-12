import { Component } from '@angular/core';

@Component({
    selector: 'app-web-workers',
    templateUrl: './web-workers.component.html',
    styleUrls: ['./web-workers.component.scss'],
    standalone: false
})
export class WebWorkersComponent {
  protected result = null;

  protected doWebWorkerJob() {
    if (typeof Worker !== 'undefined') {
      // Create a new
      const worker = new Worker(new URL('./app.worker', import.meta.url));
      worker.onmessage = ({ data }) => {
        this.result = data.result;
        console.log(`page got message: ${data.result}`);
      };
      worker.postMessage('hello');
    } else {
      // Web Workers are not supported in this environment.
      // You should add a fallback so that your program still executes correctly.
    }
  }
}
