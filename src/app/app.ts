import { Component } from '@angular/core';
import { Student } from './models/student';
import { StudentService } from './services/student';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  imports: [
    StudentForm,
    StudentList
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  students: Student[];

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
  }

  addStudent(student: Student): void {
    this.studentService.addStudent(student);
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
  }
}