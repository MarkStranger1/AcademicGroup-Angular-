import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about';
import { WelcomeComponent } from './pages/welcome/welcome';
import { GroupsComponent } from './pages/groups/groups';
import { AddStudentComponent } from './pages/add-student/add-student';
import { EditStudentComponent } from './pages/edit-student/edit-student';
import { unsavedGuard } from './guards/unsaved.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'welcome', component: WelcomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'groups/:id', component: GroupsComponent },
  { path: 'groups', component: GroupsComponent },
  { path: 'add-student', component: AddStudentComponent, canDeactivate: [unsavedGuard] },
  { path: 'edit-student/:id', component: EditStudentComponent },
  { path: '**', redirectTo: 'welcome' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}