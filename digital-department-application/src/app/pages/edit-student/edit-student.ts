import { forkJoin } from 'rxjs';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { GroupService } from '../../services/group.service';
import { Student } from '../../models/student.model';
import { Group } from '../../models/group.model';

@Component({
  selector: 'app-edit-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-student.html',
  styleUrls: ['./edit-student.css']
})
export class EditStudentComponent {
  student: Student | null = null;
  groups: Group[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private groupService: GroupService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id'); // теперь строка

    if (!id) {
      this.error = 'Неверный id студента';
      this.loading = false;
      return;
    }

    forkJoin({
      student: this.studentService.getStudentById(id),
      groups: this.groupService.getGroups()
    }).subscribe({
      next: ({ student, groups }) => {
        // теперь ID остаются строками
        this.groups = groups;
        this.student = student;
        this.loading = false;
      },
      error: (err) => {
        console.error('Ошибка при загрузке', err);
        this.error = 'Не удалось загрузить данные студента';
        this.loading = false;
      }
    });
  }

  onSubmit(form: any) {
    if (!this.student) return;

    const payload: Student = {
      ...this.student,
      // приводим к нужным типам
      birthYear: Number(this.student.birthYear),
      course: Number(this.student.course),
      admissionYear: Number(this.student.admissionYear)
      // id и groupId остаются строками
    };

    this.studentService.updateStudent(String(this.student.id), payload).subscribe({
      next: () => this.router.navigate(['/groups']),
      error: (err) => {
        console.error('Ошибка при обновлении', err);
        alert('Ошибка при обновлении студента.');
      }
    });
  }

  cancel() {
    this.router.navigate(['/groups']);
  }
}
