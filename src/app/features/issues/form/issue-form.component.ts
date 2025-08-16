import { Component, OnInit, inject, signal, computed, OnDestroy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { IssueStore } from '../../../core/state/issue.store';
import { IssueService } from '../../../core/api/issue.service';
import { Issue, CreateIssueRequest } from '../../../core/models/issue.model';
import { StatusChipComponent } from '../../../shared/ui/status-chip/status-chip.component';
import { PriorityBadgeComponent } from '../../../shared/ui/priority-badge/priority-badge.component';
import { catchError, of, timer, takeUntil, Subject } from 'rxjs';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [ReactiveFormsModule, StatusChipComponent, PriorityBadgeComponent],
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.scss']
})
export class IssueFormComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  protected store = inject(IssueStore);
  private issueService = inject(IssueService);

  protected isEditing = signal(false);
  protected showPreview = signal(false);
  protected successMessage = signal('');

  protected issueForm!: FormGroup;

  private issueId: number | null = null;
  private destroy$ = new Subject<void>();

  // Computed validation
  protected titleError = computed(() => {
    const control = this.issueForm?.get('title');
    return control?.invalid && control?.touched;
  });

  protected descriptionError = computed(() => {
    const control = this.issueForm?.get('description');
    return control?.invalid && control?.touched;
  });

  protected statusError = computed(() => {
    const control = this.issueForm?.get('status');
    return control?.invalid && control?.touched;
  });

  protected priorityError = computed(() => {
    const control = this.issueForm?.get('priority');
    return control?.invalid && control?.touched;
  });

  protected assigneeError = computed(() => {
    const control = this.issueForm?.get('assignee');
    return control?.invalid && control?.touched;
  });

  protected isFormValid = computed(() => {
    return this.issueForm?.valid;
  });

  ngOnInit() {
    this.initForm();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.issueId = +params['id'];
        this.isEditing.set(true);
        this.loadIssue();
      }
    });
  }

  private initForm() {
    this.issueForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(1)]],
      description: ['', [Validators.required, Validators.minLength(1)]],
      status: ['', Validators.required],
      priority: ['', Validators.required],
      assignee: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  private loadIssue() {
    if (!this.issueId) return;

    this.issueService.getIssue(this.issueId).pipe(
      catchError(error => {
        console.error('Failed to load issue:', error);
        return of(null);
      })
    ).subscribe(issue => {
      if (issue) {
        this.issueForm.patchValue({
          title: issue.title,
          description: issue.description,
          status: issue.status,
          priority: issue.priority,
          assignee: issue.assignee
        });
      }
    });
  }

  onSubmit() {
    if (this.issueForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    const formData = this.issueForm.value as CreateIssueRequest;

    if (this.isEditing() && this.issueId) {
      this.store.updateIssue(this.issueId, formData).subscribe({
        next: () => {
          this.successMessage.set('Issue updated successfully!');
          this.handleSuccessNavigation();
        },
        error: (error) => {
          console.error('Failed to update issue:', error);
        }
      });
    } else {
      this.store.createIssue(formData).subscribe({
        next: () => {
          this.successMessage.set('Issue created successfully!');
          this.handleSuccessNavigation();
        },
        error: (error) => {
          console.error('Failed to create issue:', error);
        }
      });
    }
  }

  private handleSuccessNavigation() {
    // Redirect after a short delay using RxJS timer
    timer(1500).pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.router.navigate(['/issues']);
    });
  }

  private markFormGroupTouched() {
    Object.keys(this.issueForm.controls).forEach(key => {
      const control = this.issueForm.get(key);
      control?.markAsTouched();
    });
  }

  protected getFormData() {
    return this.issueForm.value;
  }

  togglePreview() {
    this.showPreview.update(show => !show);
  }

  goBack() {
    this.router.navigate(['/issues']);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
