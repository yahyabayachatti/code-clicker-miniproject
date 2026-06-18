import { Injectable, OnDestroy } from '@angular/core';
import { ShopItem } from './models/shop-item';

const DEFAULT_ITEMS: ShopItem[] = [
  { name: 'Lines/Click',       count: 1, cost: 10,     lps: 0,     label: 'Upgrade' },
  { name: 'Lines/Second',      count: 0, cost: 100,    lps: 1,     label: 'Buy MPS' },
  { name: 'Programmers',       count: 0, cost: 500,    lps: 2,     label: 'Hire' },
  { name: 'Dev Teams',         count: 0, cost: 1500,   lps: 30,    label: 'Hire' },
  { name: 'AI Coders',         count: 0, cost: 7500,   lps: 50,    label: 'Hire' },
  { name: 'Servers',           count: 0, cost: 40000,  lps: 200,   label: 'Build' },
  { name: 'Quantum Computers', count: 0, cost: 150000, lps: 1000,  label: 'Build' },
  { name: 'Alien Minds',       count: 0, cost: 800000, lps: 10000, label: 'Hire' },
];

@Injectable({ providedIn: 'root' })
export class GameService implements OnDestroy {
  money = 0;
  totalLines = 0;
  linesPerClick = 1;
  linesPerSecond = 0;

  shopItems: ShopItem[] = JSON.parse(JSON.stringify(DEFAULT_ITEMS));

  private interval: any;

  constructor() {
    this.loadGame();
    this.interval = setInterval(() => {
      this.money += this.linesPerSecond;
      this.totalLines += this.linesPerSecond;
      this.saveGame();
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  clickCode(): void {
    this.money += this.linesPerClick;
    this.totalLines += this.linesPerClick;
    this.saveGame();
  }

  canAfford(item: ShopItem): boolean {
    return this.money >= item.cost;
  }

  buyItem(item: ShopItem): void {
    if (!this.canAfford(item)) return;
    this.money -= item.cost;
    if (item.name === 'Lines/Click') {
      this.linesPerClick += 1;
    } else if (item.name === 'Lines/Second') {
      this.linesPerSecond += 1;
    } else {
      this.linesPerSecond += item.lps;
    }
    item.count += 1;
    item.cost = Math.floor(item.cost * 1.15);
    this.saveGame();
  }

  resetGame(): void {
    this.money = 0;
    this.totalLines = 0;
    this.linesPerClick = 1;
    this.linesPerSecond = 0;
    this.shopItems = JSON.parse(JSON.stringify(DEFAULT_ITEMS));
    localStorage.removeItem('codeclicker');
  }

  private saveGame(): void {
    localStorage.setItem('codeclicker', JSON.stringify({
      money: this.money,
      totalLines: this.totalLines,
      linesPerClick: this.linesPerClick,
      linesPerSecond: this.linesPerSecond,
      shopItems: this.shopItems,
    }));
  }

  private loadGame(): void {
    const saved = localStorage.getItem('codeclicker');
    if (saved) {
      const data = JSON.parse(saved);
      this.money = data.money;
      this.totalLines = data.totalLines;
      this.linesPerClick = data.linesPerClick;
      this.linesPerSecond = data.linesPerSecond;
      this.shopItems = data.shopItems;
    }
  }
}
