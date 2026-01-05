import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ConfirmDeleteModalComponent } from '../delete-confirm-modal/delete-confirm-modal.component';

@Component({
  selector: 'app-users', 
  imports: [CommonModule, ConfirmDeleteModalComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  user = { id:1, name: "hamza", email:  "hamza.elghibari@gmail.com" }
  showDeleteModal = false;
  selectedUserId!: number; 
   openDeleteModal(userId: number) {
    this.selectedUserId = userId;
    this.showDeleteModal = true;
  }  
  deleteUser() {
    alert("logic to delete user")
    this.showDeleteModal = false; }

      closeModal() {
    this.showDeleteModal = false; }}
