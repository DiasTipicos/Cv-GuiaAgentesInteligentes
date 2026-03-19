import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Footer } from './shared/footer/footer';
import { routeAnimations } from './route-animations';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  animations: [routeAnimations],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('carlos-borunda-site');
  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }
}

