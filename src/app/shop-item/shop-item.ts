import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopItem } from '../models/shop-item';

@Component({
  selector: 'app-shop-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop-item.html',
  styleUrls: ['./shop-item.css']
})
export class ShopItemComponent {
  @Input() item!: ShopItem;
  @Input() canAfford!: boolean;
  @Output() bought = new EventEmitter<void>();

  buy() {
    this.bought.emit();
  }
}
