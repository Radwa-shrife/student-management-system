import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      name: 'Ahmed Ali',
      age: 20,
      grade: 95
    },
    {
      id: 2,
      name: 'Sara Mohamed',
      age: 22,
      grade: 83
    },
    {
      id: 3,
      name: 'Omar Hassan',
      age: 19,
      grade: 45
    }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    this.students.push(student);
  }

  deleteStudent(id: number): void {
    const index = this.students.findIndex(
      student => student.id === id
    );

    if (index !== -1) {
      this.students.splice(index, 1);
    }
  }
}