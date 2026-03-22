import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [MatIcon, RouterOutlet, RouterModule],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class Main implements OnInit {
  public currentRoute: WritableSignal<string> = signal("/home");
  private readonly router = inject(Router);


  ngOnInit(): void {
    const routeUrl = this.router.url;
    this.currentRoute.set(routeUrl);
    this.listenRouteNavigation();
  }

  private listenRouteNavigation(): void {
    this.router.events.subscribe(() => {
      const routeUrl = this.router.url;
      this.currentRoute.set(routeUrl);
    })
  }

  public navigate(url: string): void {
    this.router.navigateByUrl(url);
  }
}
