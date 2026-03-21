import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TaskService, Task } from '../../../core/services/task.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {

  projectId!: string;
  tasks: Task[] = [];

  newTask: Task = {
    title: '',
    description: '',
    status: 'TODO'
  };

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.projectId = id ?? '';
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks(this.projectId).subscribe({
      next: (data) => this.tasks = data,
      error: () => alert('Failed to load tasks')
    });
  }

  createTask() {
    if (!this.newTask.title || !this.projectId) return;

    this.taskService.createTask(this.projectId, this.newTask).subscribe({
      next: () => {
        this.newTask = { title: '', description: '', status: 'TODO' };
        this.loadTasks();
      },
      error: () => alert('Failed to create task')
    });
  }

  updateStatus(task: Task, newStatus: Task['status']) {
    const updatedTask = { ...task, status: newStatus };

    this.taskService.updateTask(task.id!, updatedTask).subscribe({
      next: () => this.loadTasks(),
      error: () => alert('Failed to update task')
    });
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id).subscribe({
      next: () => this.loadTasks(),
      error: () => alert('Failed to delete task')
    });
  }
}