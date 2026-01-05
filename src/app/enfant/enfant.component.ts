import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-enfant',
  imports: [CommonModule],
  templateUrl: './enfant.component.html',
  styleUrl: './enfant.component.css'
})
export class EnfantComponent {
@Output() childEvent = new EventEmitter<string>();

  notify() {
    this.childEvent.emit('this is an update coming from the child component');
  }      }