import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() studentAdded = new EventEmitter<Student>();

  studentForm = new FormGroup({
    name: new FormControl('', [
      Validators.required
    ]),

    age: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(18)
    ]),

    grade: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(100)
    ])
  });

  addStudent(): void {
    if (this.studentForm.valid) {
      const student: Student = {
        id: Date.now(),
        name: this.studentForm.value.name!,
        age: Number(this.studentForm.value.age),
        grade: Number(this.studentForm.value.grade)
      };

      this.studentAdded.emit(student);

      this.studentForm.reset();
    } else {
      this.studentForm.markAllAsTouched();
    }
  }
}