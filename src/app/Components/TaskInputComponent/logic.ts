import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  imports: [FormsModule],
  templateUrl: './template.html',
  styleUrl: './style.css'
})
export class TaskInputComponent {
  title: string = '';
  description: string = '';
  priority: string = '';
  dueDate: string = '';
  category: string = '';
  tags: string = '';

  logTask(): void {
    const newTask = {
      title: this.title,
      description: this.description,
      priority: this.priority,
      dueDate: this.dueDate,
      category: this.category,
      tags: this.tags
    };

    console.log(newTask);

    this.title = '';
    this.description = '';
    this.priority = '';
    this.dueDate = '';
    this.category = '';
    this.tags = '';
  }
}