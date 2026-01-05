import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EnfantComponent } from '../enfant/enfant.component';

@Component({
 selector: 'app-parent',
 imports: [CommonModule,EnfantComponent],
 templateUrl: './parent.component.html',
 styleUrl: './parent.component.css'
})
export class ParentComponent {
 message='Watch here to detect changes in child component';
 
  getUpdate($event:string){
 this.message=$event;
 }
}