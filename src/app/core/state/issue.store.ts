import { Injectable, signal, computed, effect } from '@angular/core';
import { Issue, IssueFilters } from '../models/issue.model';
import { IssueService } from '../api/issue.service';
import { catchError, of, switchMap, tap, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IssueStore {
  // State signals
  private readonly _issues = signal<Issue[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);
  private readonly _filters = signal<IssueFilters>({});
  private readonly _currentIssue = signal<Issue | null>(null);

  // Computed signals
  readonly issues = this._issues.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly currentIssue = this._currentIssue.asReadonly();

  // Computed filtered issues
  readonly filteredIssues = computed(() => {
    const issues = this._issues();
    const filters = this._filters();

    return issues.filter(issue => {
      if (filters.status && issue.status !== filters.status) return false;
      if (filters.priority && issue.priority !== filters.priority) return false;
      if (filters.assignee && !issue.assignee.toLowerCase().includes(filters.assignee.toLowerCase())) return false;
      if (filters.q) {
        const query = filters.q.toLowerCase();
        return issue.title.toLowerCase().includes(query) ||
               issue.description.toLowerCase().includes(query);
      }
      return true;
    });
  });

  // Computed statistics
  readonly stats = computed(() => {
    const issues = this._issues();
    return {
      total: issues.length,
      todo: issues.filter(i => i.status === 'todo').length,
      inProgress: issues.filter(i => i.status === 'in_progress').length,
      done: issues.filter(i => i.status === 'done').length
    };
  });

  constructor(private issueService: IssueService) {
    // Load issues on initialization
    this.loadIssues();
  }

  // Actions
  loadIssues() {
    this._loading.set(true);
    this._error.set(null);

    this.issueService.getIssues(this._filters())
      .pipe(
        tap(issues => {
          this._issues.set(issues);
          this._loading.set(false);
        }),
        catchError(error => {
          this._error.set(error.message || 'Failed to load issues');
          this._loading.set(false);
          return of([]);
        })
      )
      .subscribe();
  }

  setFilters(filters: Partial<IssueFilters>) {
    this._filters.update(current => ({ ...current, ...filters }));
    this.loadIssues();
  }

  clearFilters() {
    this._filters.set({});
    this.loadIssues();
  }

  setCurrentIssue(issue: Issue | null) {
    this._currentIssue.set(issue);
  }

  createIssue(issueData: Omit<Issue, 'id' | 'createdAt' | 'updatedAt'>): Observable<Issue | null> {
    this._loading.set(true);
    this._error.set(null);

    return this.issueService.createIssue(issueData).pipe(
      tap(newIssue => {
        if (newIssue) {
          this._issues.update(issues => [newIssue, ...issues]);
          this._loading.set(false);
        }
      }),
      catchError(error => {
        this._error.set(error.message || 'Failed to create issue');
        this._loading.set(false);
        return of(null);
      })
    );
  }

  updateIssue(id: number, updates: Partial<Issue>): Observable<Issue | null> {
    this._loading.set(true);
    this._error.set(null);

    return this.issueService.updateIssue(id, updates).pipe(
      tap(updatedIssue => {
        if (updatedIssue) {
          this._issues.update(issues =>
            issues.map(issue => issue.id === id ? updatedIssue : issue)
          );
          this._loading.set(false);
        }
      }),
      catchError(error => {
        this._error.set(error.message || 'Failed to update issue');
        this._loading.set(false);
        return of(null);
      })
    );
  }

  deleteIssue(id: number): Observable<boolean> {
    this._loading.set(true);
    this._error.set(null);

    return this.issueService.deleteIssue(id).pipe(
      tap(() => {
        this._issues.update(issues => issues.filter(issue => issue.id !== id));
        this._loading.set(false);
      }),
      switchMap(() => of(true)),
      catchError(error => {
        this._error.set(error.message || 'Failed to delete issue');
        this._loading.set(false);
        return of(false);
      })
    );
  }

  clearError() {
    this._error.set(null);
  }
}
