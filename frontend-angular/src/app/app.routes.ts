import { Routes } from '@angular/router';
import { Register } from './feauters/register/register';
import { Home } from './pages/home/home';
import { Login } from './feauters/login/login';

export const routes: Routes = [
      {
    path: '',
    component: Home,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'login',
    component: Login,
  },



];
