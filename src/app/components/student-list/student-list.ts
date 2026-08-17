import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule, StudentCard],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  @Input() students: Student[] = [];

  @Output() studentDeleted = new EventEmitter<number>();

  searchText: string = '';
  showList: boolean = true;
  sortHighestFirst: boolean = true;

  get filteredStudents(): Student[] {
    const filtered = this.students.filter(student =>
      student.name
        .toLowerCase()
        .includes(this.searchText.toLowerCase())
    );

    return filtered.sort((firstStudent, secondStudent) => {
      if (this.sortHighestFirst) {
        return secondStudent.grade - firstStudent.grade;
      }

      return firstStudent.grade - secondStudent.grade;
    });
  }

  get passedStudents(): number {
    return this.students.filter(student => student.grade >= 50).length;
  }

  get failedStudents(): number {
    return this.students.filter(student => student.grade < 50).length;
  }

  toggleList(): void {
    this.showList = !this.showList;
  }

  toggleSort(): void {
    this.sortHighestFirst = !this.sortHighestFirst;
  }

  deleteStudent(id: number): void {
    this.studentDeleted.emit(id);
  }
}