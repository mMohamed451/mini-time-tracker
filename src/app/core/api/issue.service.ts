import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue, IssueFilters, CreateIssueRequest, UpdateIssueRequest } from '../models/issue.model';

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private readonly apiUrl = 'http://localhost:3000/issues';

  constructor(private http: HttpClient) {}

  getIssues(filters: IssueFilters = {}): Observable<Issue[]> {
    let params = new HttpParams();

    Object.keys(filters).forEach(key => {
      const value = filters[key as keyof IssueFilters];
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value.toString());
      }
    });

    return this.http.get<Issue[]>(this.apiUrl, { params });
  }

  getIssue(id: number): Observable<Issue> {
    return this.http.get<Issue>(`${this.apiUrl}/${id}`);
  }

  createIssue(issue: CreateIssueRequest): Observable<Issue> {
    const newIssue = {
      ...issue,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return this.http.post<Issue>(this.apiUrl, newIssue);
  }

  updateIssue(id: number, updates: UpdateIssueRequest): Observable<Issue> {
    const updateData = {
      ...updates,
      updatedAt: new Date().toISOString()
    };
    return this.http.patch<Issue>(`${this.apiUrl}/${id}`, updateData);
  }

  deleteIssue(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
