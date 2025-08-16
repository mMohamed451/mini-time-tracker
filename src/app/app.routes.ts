import { Routes } from '@angular/router';
import { IssueListComponent } from './features/issues/list/issue-list.component';
import { IssueFormComponent } from './features/issues/form/issue-form.component';
import { IssueDetailsComponent } from './features/issues/details/issue-details.component';

export const routes: Routes = [
  { path: '', redirectTo: '/issues', pathMatch: 'full' },
  { path: 'issues', component: IssueListComponent },
  { path: 'issues/new', component: IssueFormComponent },
  { path: 'issues/:id', component: IssueDetailsComponent },
  { path: 'issues/:id/edit', component: IssueFormComponent },
  { path: '**', redirectTo: '/issues' }
];
