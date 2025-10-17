import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToDoService } from '../../services/todoservice';
import { ToDoItem } from '../../models/todo.model';
import { TodoAdd } from '../todo-add/todo-add';
import { FormsModule } from '@angular/forms'; 
import { TodoTable } from '../../Shared/todo-table/todo-table';
import { ConfirmModal } from '../../Shared/confirm-modal/confirm-modal';
import { MESSAGES } from '../../Shared/messages.constants';


@Component({
  selector: 'todo-list',
  standalone: true,
  imports: [CommonModule, TodoAdd, FormsModule, TodoTable, ConfirmModal],
  templateUrl: './todo-list.html',
})
export class TodoList {

  // Modal state
  showModal = false;
  
  editId: number | null = null;
  editTitle = '';
  editStatus: boolean = false;
  editDueDate: string | null = null;
  constantMessages = MESSAGES;

  todoService = inject(ToDoService);

  ngOnInit(): void {
    this.todoService.getAllToDoItems().subscribe();
  }

  handleDelete(id: number) {
    this.todoService.deleteToDoItem(id).subscribe();
  }

// Open todo-add modal
openModal() {
  this.showModal = true;
}

// Close todo-add modal 
closeModal(event: MouseEvent) {
  this.showModal = false;
}

// Handle add from modal form
handleAddModal(todo: { title: string, dueDate?: string, isCompleted: boolean }) {
  this.todoService.addToDoItem(todo).subscribe(() => {
    this.showModal = false; // close modal after successful add
  });
}


// Modal state
showDeleteModal = false;
todoToDeleteId: number | null = null;

// When delete button is clicked
confirmDeleteModal(id: number) {
  this.todoToDeleteId = id;
  this.showDeleteModal = true;
}

// Close modal without deleting
closeDeleteModal() {
  this.showDeleteModal = false;
  this.todoToDeleteId = null;
}

// delete the selected todo Item
confirmDelete() {
  if (this.todoToDeleteId != null) {
    this.todoService.deleteToDoItem(this.todoToDeleteId).subscribe(() => {
      this.showDeleteModal = false;
      this.todoToDeleteId = null;
    });
  }
}

saveEdit() {
  if (this.editId != null && this.editTitle.trim()) {
    const updated = { id: this.editId, title: this.editTitle.trim(), isCompleted: this.editStatus, dueDate: this.editDueDate ? new Date(this.editDueDate).toISOString() : null} as ToDoItem;
    this.todoService.updateToDoItem(updated).subscribe(() => {
      this.editId = null;
      this.editTitle = '';
    });
  }
}


startEdit(todo: ToDoItem) {
  this.editId = todo.id!;
  this.editTitle = todo.title;
  this.editStatus = todo.isCompleted;
  this.editDueDate = todo.dueDate ? this.formatDateForInput(todo.dueDate) : null;
  
}

// Helper to format date as yyyy-MM-dd for date input
formatDateForInput(date: string | Date): string {
  const d = new Date(date);
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

cancelEdit() {
  this.editId = null;
  this.editTitle = '';
  this.editDueDate = null;
}

}
