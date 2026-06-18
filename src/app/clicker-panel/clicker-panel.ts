import { Component, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../game.service';

@Component({
  selector: 'app-clicker-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './clicker-panel.html',
  styleUrls: ['./clicker-panel.css']
})
export class ClickerPanelComponent implements OnDestroy {
  clicking = false;
  private clickTimer: any;

  constructor(
    public game: GameService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnDestroy() {
    clearTimeout(this.clickTimer);
  }

  clickCode() {
    this.clicking = true;
    this.game.clickCode();
    clearTimeout(this.clickTimer);
    this.clickTimer = setTimeout(() => {
      this.clicking = false;
      this.cdr.markForCheck();
    }, 150);
  }

  resetGame() {
    this.game.resetGame();
  }
}
