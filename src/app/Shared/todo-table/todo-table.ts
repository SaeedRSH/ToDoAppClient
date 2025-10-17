import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToDoItem } from '../../models/todo.model';
import { FormsModule } from '@angular/forms';
import {  inject, signal, effect } from '@angular/core';
import { ToDoService } from '../../services/todoservice';
import { MESSAGES } from '../messages.constants';


@Component({
  selector: 'todo-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-table.html',
})
export class TodoTable {

  messages = MESSAGES.TODOSTATUS;
   @Input() todos: ToDoItem[] = [];

  @Input() editId: number | null = null;
  @Input() editTitle: string = '';
  @Input() editDueDate: string | null = null;
  @Input() editStatus: boolean = false;

  @Output() startEdit = new EventEmitter<ToDoItem>();
  @Output() saveEdit = new EventEmitter<void>();
  @Output() cancelEdit = new EventEmitter<void>();
  @Output() confirmDelete = new EventEmitter<number>();

  @Output() editTitleChange = new EventEmitter<string>();
  @Output() editDueDateChange = new EventEmitter<string>();
  @Output() editStatusChange = new EventEmitter<boolean>();


  // Two-way binding helper for ngModel with editTitle
  onEditTitleChange(title: string) {
    this.editTitle = title;
  }

  onEditDueDateChange(date: string) {
    this.editDueDate = date;
  }

  onEditStatusChange(status: boolean) {
    this.editStatus = status;
  }
}