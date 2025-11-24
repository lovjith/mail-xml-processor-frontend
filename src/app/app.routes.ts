import { Routes } from '@angular/router';
import { EmailTester } from './features/email-tester/email-tester';

export const routes: Routes = [
  {
    path: '',
    component: EmailTester
  },
  {
    path: '**',
    redirectTo: ''
  }
];
