import { Component, signal, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MESSAGES } from '../../Shared/messages.constants';

@Component({
  selector: 'todo-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-add.html',
})
export class TodoAdd {

  // Output event emitter that sends the new todo data to the parent when submitted
  @Output() add = new EventEmitter<{ title: string, dueDate?: string, isCompleted: boolean }>();
  
  messages = MESSAGES.TODOADDFORM; 
  // Define the reactive form with default values and validators
  form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(1)]),
    dueDate: new FormControl('', [Validators.required]),
    isCompleted: new FormControl(false)
  });

  // Getter for easier access to the title form control in the template
   get titleControl() {
    return this.form.get('title') as FormControl;
  }

  // Getter for easier access to the dueDate form control in the template
   get dueDateControl() {
    return this.form.get('dueDate') as FormControl;
  }

  // Handle form submission
  onSubmit() {
    const formValue = this.form.value; // <-- get the form values here

    // Prevent submission if title is empty or only whitespace
    if (!formValue.title || formValue.title.trim() === '') return;

    // Emit the new todo item to the parent component
    this.add.emit({
      title: formValue.title.trim(),
      dueDate: formValue.dueDate ? formValue.dueDate : undefined,
      isCompleted: formValue.isCompleted ? formValue.isCompleted : false
    });

    // Reset the form after successful submission
    this.form.reset({ isCompleted: false }); // reset the form
  }
}