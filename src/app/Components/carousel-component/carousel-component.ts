import { Component } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel-component.html',
  styleUrl: './carousel-component.css'
})
export class CarouselComponent {
  images: string[] = [
    './assets/1.jpg',
    './assets/2.jpg',
    './assets/3.jpg'
  ];
  currentIndex = 1; 
  intervalId: any = null;

  goToImage(index: number): void {
    this.currentIndex = index;
  }

  startAutoPlay(): void {
    if (this.intervalId) {
      return;
    }

    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length
      
    }, 2000);
  }

  stopAutoPlay(): void {
    clearInterval(this.intervalId);
    this.intervalId = null;
  }
}