import { Component, ChangeDetectorRef, OnInit, OnDestroy } from '@angular/core';
import { GameService } from './game.service';
import { ClickerPanelComponent } from './clicker-panel/clicker-panel';
import { ShopPanelComponent } from './shop-panel/shop-panel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ClickerPanelComponent, ShopPanelComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit, OnDestroy {
  private interval: any;

  constructor(
    private game: GameService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Trigger change detection every second so the UI reflects passive income ticks
    this.interval = setInterval(() => {
      this.cdr.detectChanges();
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }
}
