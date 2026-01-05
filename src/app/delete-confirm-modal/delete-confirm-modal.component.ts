import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core'; @Component({
  selector: 'app-delete-confirm-modal',
  templateUrl: './delete-confirm-modal.component.html',
  imports: [CommonModule],
  styleUrl: './delete-confirm-modal.component.css'
})
export class ConfirmDeleteModalComponent { // DATA from parent
  @Input() title = 'Delete item';
  @Input() message = 'Are you sure you want to delete this item?';
  @Input() isOpen = false; // EVENTS to parent
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>(); 

  onConfirm() {
    this.confirm.emit();
  } 
  onCancel() {
    this.cancel.emit();
  }
}