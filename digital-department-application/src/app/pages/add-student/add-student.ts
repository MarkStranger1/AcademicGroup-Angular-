import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { GroupService } from '../../services/group.service';
import { Group } from '../../models/group.model';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-add-student',
  standalone: true,
  templateUrl: './add-student.html',
  styleUrls: ['./add-student.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class AddStudentComponent {
  studentForm!: FormGroup;
  groups: Group[] = [];
  isSaved = false; // Для Guard

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private groupService: GroupService,
    private router: Router
  ) {}

  ngOnInit() {
    this.studentForm = this.fb.group({
      fullName: ['', Validators.required],
      birthYear: [
        '',
        [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())],
      ],
      groupId: ['', Validators.required],
      course: ['', [Validators.required, Validators.min(1), Validators.max(6)]],
      admissionYear: [
        '',
        [Validators.required, Validators.min(2000), Validators.max(new Date().getFullYear())],
      ],
    });

    this.groupService.getGroups().subscribe((data) => (this.groups = data));
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const newStudent: Student = {
        ...this.studentForm.value,
        id: Date.now().toString(),      // уникальный ID как строка
        groupId: this.studentForm.value.groupId.toString() // чтобы тоже было строкой
      };

      this.studentService.createStudent(newStudent).subscribe((savedStudent) => {
        this.isSaved = true;
        this.router.navigate(['/edit-student', savedStudent.id]);
      });
    }
  }
}
