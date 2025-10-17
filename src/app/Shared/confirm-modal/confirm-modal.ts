import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MESSAGES } from '../messages.constants';

@Component({
  selector: 'confirm-modal',
  imports: [CommonModule],
  templateUrl: './confirm-modal.html',
  styleUrl: './confirm-modal.scss'
})

export class ConfirmModal {
  @Input() show = false;
  @Input() title: string = MESSAGES.CONFIRM.DELETE_TITLE;
  @Input() message: string = MESSAGES.CONFIRM.DELETE_MESSAGE;

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  handleConfirm() {
    this.confirm.emit();
  }

  handleCancel() {
    this.cancel.emit();
  }
}
