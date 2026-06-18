import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../game.service';
import { ShopItemComponent } from '../shop-item/shop-item';
import { ShopItem } from '../models/shop-item';

@Component({
  selector: 'app-shop-panel',
  standalone: true,
  imports: [CommonModule, ShopItemComponent],
  templateUrl: './shop-panel.html',
  styleUrls: ['./shop-panel.css']
})
export class ShopPanelComponent {
  constructor(public game: GameService) {}

  canAfford(item: ShopItem): boolean {
    return this.game.canAfford(item);
  }

  buyItem(item: ShopItem): void {
    this.game.buyItem(item);
  }
}
