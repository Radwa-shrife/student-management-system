import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  @Input({ required: true }) student!: Student;

  @Output() studentDeleted = new EventEmitter<number>();

  showDetails: boolean = false;

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  deleteStudent(): void {
    this.studentDeleted.emit(this.student.id);
  }

  get isPassed(): boolean {
    return this.student.grade >= 50;
  }

  get passStatus(): string {
    return this.isPassed ? 'Passed' : 'Failed';
  }

  get gradeStatus(): string {
    const grade = this.student.grade;

    if (grade >= 95) {
      return 'Excellent';
    } else if (grade >= 80) {
      return 'Very Good';
    } else if (grade >= 65) {
      return 'Good';
    } else if (grade >= 50) {
      return 'Pass';
    } else {
      return 'Failed';
    }
  }
}