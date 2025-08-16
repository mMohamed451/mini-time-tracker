export interface Issue {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  createdAt: string;
  updatedAt: string;
}

export interface IssueFilters {
  q?: string;
  status?: string;
  priority?: string;
  assignee?: string;
  _page?: number;
  _limit?: number;
  _sort?: string;
  _order?: 'asc' | 'desc';
}

export interface CreateIssueRequest {
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
}

export interface UpdateIssueRequest extends Partial<CreateIssueRequest> {}
