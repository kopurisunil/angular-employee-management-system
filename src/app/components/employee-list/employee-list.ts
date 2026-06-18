import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeListComponent {

  employees: any[] = [];
  searchText: string = '';
  showAddForm = false;
  currentPage = 1;
  itemsPerPage = 5;


  newEmployee = {
    name: '',
    email: '',
    username: ''
  };

  addEmployeeRecord() {

    const employee = {
      id: this.employees.length + 1,
      ...this.newEmployee
    };

    this.employees.unshift(employee);

    this.newEmployee = {
      name: '',
      email: '',
      username: ''
    };

    this.showAddForm = false;
  }


  private employeeService = inject(EmployeeService);

  ngOnInit() {

    const localData = localStorage.getItem('employees');

    if (localData) {
      this.employees = JSON.parse(localData);
    }
    else {
      this.employeeService.getEmployees().subscribe({
        next: (data) => {
          this.employees = data;
          localStorage.setItem(
            'employees',
            JSON.stringify(this.employees)
          );
        }
      });
    }
  }

  addEmployee(employee: any) {
    this.employees.push({
      id: this.employees.length + 1,
      ...this.newEmployee
    });
  }
  deleteEmployee(id: number) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmDelete) {
      this.employees = this.employees.filter(
        emp => emp.id !== id
      );
    }

    localStorage.setItem(
      'employees',
      JSON.stringify(this.employees)
    );
  }

  selectedEmployee: any = null;

  editEmployee(emp: any) {
    this.selectedEmployee = { ...emp };
  }


  updateEmployee() {
    const index = this.employees.findIndex(
      e => e.id === this.selectedEmployee.id
    );

    if (index !== -1) {
      this.employees[index] = { ...this.selectedEmployee };
    }

    this.selectedEmployee = null;
    localStorage.setItem(
      'employees',
      JSON.stringify(this.employees)
    );

  }
  get filteredEmployees() {
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(
        this.searchText.toLowerCase()
      )
    );
  }

  get paginatedEmployees() {

    const sortedEmployees = [...this.employees]
    .sort((a, b) => a.id - b.id);

  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;

  return sortedEmployees.slice(start, end);
  }
  get totalPages() {
    return Math.ceil(
      this.filteredEmployees.length /
      this.itemsPerPage
    );
  }

}