import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Galary } from './galary/galary';
import { About } from './about/about';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Landing } from './landing/landing';
import { Veg } from './veg/veg';
import { Nonveg } from './nonveg/nonveg';
import { Drinks } from './drinks/drinks';

@NgModule({
  declarations: [App, Home, Galary, About, Signup, Login, Landing, Veg, Nonveg, Drinks],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
