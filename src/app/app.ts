import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InitialScreen } from './shared/components/initial-screen/initial-screen';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InitialScreen, MatIcon],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('smart-sip');

  protected readonly showInitialScreen: WritableSignal<boolean> = signal(true);

  ngOnInit(): void {
    setTimeout(() => {
      this.showInitialScreen.set(false);
    }, 3000)
  }
}
