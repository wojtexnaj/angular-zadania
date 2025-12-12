import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NgZoneComponent } from './ng-zone.component';

const routes: Routes = [
  {
    path: '',
    component: NgZoneComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations: [NgZoneComponent],
  providers: [],
})
export class NgZoneModule {}
