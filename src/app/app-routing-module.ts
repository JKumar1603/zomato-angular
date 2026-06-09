import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Galary } from './galary/galary';
import { About } from './about/about';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Landing } from './landing/landing';
import { Veg } from './veg/veg';
import { Nonveg } from './nonveg/nonveg';
import { Drinks } from './drinks/drinks';

const routes: Routes = [
  { path: '', component: Landing },
  { path: 'home', component: Home },
  { path: 'galary', component: Galary },
  { path: 'about', component: About },
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },
  { path: 'veg', component: Veg },
  { path: 'nonveg', component: Nonveg },
  { path: 'drinks', component: Drinks },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }