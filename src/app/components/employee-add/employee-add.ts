import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-add.html',
   styleUrls: ['./employee-add.css']
})
export class EmployeeAddComponent {

  employeeForm: any;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required]
    });
  }

  onSubmit() {
    console.log(this.employeeForm.value);
  }
}