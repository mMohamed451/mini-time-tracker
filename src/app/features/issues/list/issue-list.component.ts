import { Component, OnInit, inject, signal, computed, OnDestroy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { SlicePipe, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { IssueStore } from '../../../core/state/issue.store';
import { Issue, IssueFilters } from '../../../core/models/issue.model';
import { StatusChipComponent } from '../../../shared/ui/status-chip/status-chip.component';
import { PriorityBadgeComponent } from '../../../shared/ui/priority-badge/priority-badge.component';
import { Subject, takeUntil, debounceTime } from 'rxjs';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [ReactiveFormsModule, SlicePipe, DatePipe, StatusChipComponent, PriorityBadgeComponent],
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.scss']
})
export class IssueListComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private fb = inject(FormBuilder);
  protected store = inject(IssueStore);

  protected filterForm!: FormGroup;

  // Computed properties
  protected hasActiveFilters = computed(() => {
    const formValue = this.filterForm?.value;
    return formValue?.searchQuery || formValue?.statusFilter || formValue?.priorityFilter || formValue?.assigneeFilter;
  });

  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.initForm();

    // Initialize filters from store if they exist
    const currentFilters = this.store.filters();
    if (currentFilters.q || currentFilters.status || currentFilters.priority || currentFilters.assignee) {
      this.filterForm.patchValue({
        searchQuery: currentFilters.q || '',
        statusFilter: currentFilters.status || '',
        priorityFilter: currentFilters.priority || '',
        assigneeFilter: currentFilters.assignee || ''
      });
    }
  }

  private initForm() {
    this.filterForm = this.fb.group({
      searchQuery: [''],
      statusFilter: [''],
      priorityFilter: [''],
      assigneeFilter: ['']
    });

    // Set up form value changes subscription with debounce
    this.filterForm.valueChanges.pipe(
      debounceTime(300),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.applyFilters();
    });
  }

  applyFilters() {
    const formValue = this.filterForm.value;
    const filters: Partial<IssueFilters> = {};

    if (formValue.searchQuery) filters.q = formValue.searchQuery;
    if (formValue.statusFilter) filters.status = formValue.statusFilter;
    if (formValue.priorityFilter) filters.priority = formValue.priorityFilter;
    if (formValue.assigneeFilter) filters.assignee = formValue.assigneeFilter;

    this.store.setFilters(filters);
  }

  clearSearch() {
    this.filterForm.patchValue({ searchQuery: '' });
  }

  clearFilters() {
    this.filterForm.patchValue({
      searchQuery: '',
      statusFilter: '',
      priorityFilter: '',
      assigneeFilter: ''
    });
    this.store.clearFilters();
  }

  viewIssue(issue: Issue) {
    this.store.setCurrentIssue(issue);
    this.router.navigate(['/issues', issue.id]);
  }

  createNewIssue() {
    this.router.navigate(['/issues/new']);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
