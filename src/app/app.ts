import { Component, signal } from '@angular/core';
import { TaskInputComponent } from './Components/TaskInputComponent/logic';
import { HeaderComponent } from './Components/HeaderComponent/logic';
import { FooterComponent } from './Components/FooterComponent/logic';
import { TaskListComponent } from './Components/TaskListComponent/logic';
import { CarouselComponent } from './Components/carousel-component/carousel-component';


@Component({
  selector: 'app-root',
  imports: [TaskInputComponent, HeaderComponent, FooterComponent, TaskListComponent, CarouselComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('D01_Lab');
}
