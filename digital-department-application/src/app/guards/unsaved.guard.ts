import { CanDeactivateFn } from '@angular/router';
import { AddStudentComponent } from '../pages/add-student/add-student';

export const unsavedGuard: CanDeactivateFn<AddStudentComponent> = (component) => {
  if (component.studentForm.dirty && !component.isSaved) {
    return confirm('Вы уверены, что хотите покинуть страницу без сохранения данных?');
  }
  return true;
};
