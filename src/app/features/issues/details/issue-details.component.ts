import { Component, OnInit, inject, signal } from '@angular/core';
import { TitleCasePipe, DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { IssueService } from '../../../core/api/issue.service';
import { Issue } from '../../../core/models/issue.model';
import { StatusChipComponent } from '../../../shared/ui/status-chip/status-chip.component';
import { PriorityBadgeComponent } from '../../../shared/ui/priority-badge/priority-badge.component';
import { catchError, of, finalize } from 'rxjs';

@Component({
  selector: 'app-issue-details',
  standalone: true,
  imports: [TitleCasePipe, DatePipe, StatusChipComponent, PriorityBadgeComponent],
  templateUrl: './issue-details.component.html',
  styleUrls: ['./issue-details.component.scss']
})
export class IssueDetailsComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private issueService = inject(IssueService);

  protected issue = signal<Issue | null>(null);
  protected isLoading = signal(true);
  protected isNotFound = signal(false);
  protected deleteError = signal<string | null>(null);

  private issueId: number | null = null;

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        const id = +params['id'];
        if (isNaN(id) || id <= 0) {
          this.isNotFound.set(true);
          this.isLoading.set(false);
          return;
        }
        this.issueId = id;
        this.loadIssue();
      }
    });
  }

  private loadIssue() {
    if (!this.issueId) return;

    this.isLoading.set(true);
    this.issue.set(null);
    this.isNotFound.set(false);

    this.issueService.getIssue(this.issueId).pipe(
      catchError(error => {
        console.error('Failed to load issue:', error);
        this.isNotFound.set(true);
        return of(null);
      }),
      finalize(() => this.isLoading.set(false))
    ).subscribe(issue => {
      if (issue) {
        this.issue.set(issue);
      } else {
        this.isNotFound.set(true);
      }
    });
  }

  editIssue() {
    if (this.issueId) {
      this.router.navigate(['/issues', this.issueId, 'edit']);
    }
  }

  deleteIssue() {
    if (!this.issueId || !confirm('Are you sure you want to delete this issue?')) return;

    this.deleteError.set(null);

    this.issueService.deleteIssue(this.issueId).pipe(
      catchError(error => {
        console.error('Failed to delete issue:', error);
        this.deleteError.set('Failed to delete issue. Please try again.');
        return of(null);
      })
    ).subscribe(() => {
      this.router.navigate(['/issues']);
    });
  }

  clearDeleteError() {
    this.deleteError.set(null);
  }

  goBack() {
    this.router.navigate(['/issues']);
  }
}
