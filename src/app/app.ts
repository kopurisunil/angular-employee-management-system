import { Component, signal } from '@angular/core';
import {EmployeeListComponent } from '../app/components/employee-list/employee-list';

@Component({
  selector: 'app-root',
  imports: [EmployeeListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee-management-system');
}
