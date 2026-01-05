import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnfantComponent } from './enfant/enfant.component';
import { ParentComponent } from './parent/parent.component';
import { UsersComponent } from './users/users.component';
import { ConfirmDeleteModalComponent } from './delete-confirm-modal/delete-confirm-modal.component';

@Component({
  selector: 'app-root',
  imports: [ParentComponent,EnfantComponent,UsersComponent ,ConfirmDeleteModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent{
  title = 'Angularpract';
}
