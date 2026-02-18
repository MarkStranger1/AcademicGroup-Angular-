import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroupService } from '../../services/group.service';
import { StudentService } from '../../services/student.service';
import { Group } from '../../models/group.model';
import { Student } from '../../models/student.model';
import { Router } from '@angular/router';
import { HighlightYoungDirective } from '../../directives/highlight-young.directive';
import { CenturyPipe } from '../../pipes/century.pipe';

@Component({
  selector: 'app-groups',
  templateUrl: './groups.html',
  styleUrls: ['./groups.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HighlightYoungDirective, CenturyPipe]
})
export class GroupsComponent {
  groups: Group[] = [];
  students: Student[] = [];
  selectedGroupId: number | null = null;

  constructor(
    private groupService: GroupService,
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.groupService.getGroups().subscribe((data) => {
      this.groups = data;
    });
  }

  onGroupChange() {
    this.studentService.getStudents().subscribe((students) => {
      this.students = students.filter(
        s => Number(s.groupId) === Number(this.selectedGroupId)
      );
      console.log('filtered students =', this.students);
    });
  }

  // Переход на страницу "Добавление нового студента"
  goToAddStudent() {
    this.router.navigate(['/add-student']);
  }

  editStudent(id: number) {
    this.router.navigate(['/edit-student', id]);
  }
}
