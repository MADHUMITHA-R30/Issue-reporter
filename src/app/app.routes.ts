import { Routes } from '@angular/router';
import { CitizenComponent } from './citizen/citizen.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
  { path: '', component: CitizenComponent },
  { path: 'citizen', component: CitizenComponent },
  { path: 'admin', component: AdminComponent },
];
