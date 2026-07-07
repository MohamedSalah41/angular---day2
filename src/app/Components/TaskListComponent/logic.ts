import { Component } from '@angular/core';
import { TaskCardComponent } from '../TaskCardComponent/logic';

@Component({
  selector: 'app-task-list',
  templateUrl: './template.html',
  styleUrl: './style.css',
  imports: [TaskCardComponent]
})
export class TaskListComponent {}