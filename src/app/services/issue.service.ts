import { Injectable } from '@angular/core';
import { Issue } from '../models/issue.model';

@Injectable({ providedIn: 'root' })
export class IssueService {
  private issues: Issue[] = [];

  addIssue(issue: Issue) {
    // auto assign department
    if (issue.category === 'Road' || issue.category === 'Pothole')
      issue.department = 'Public Works';
    else if (issue.category === 'Streetlight') issue.department = 'Electricity';
    else if (issue.category === 'Trash') issue.department = 'Sanitation';
    else issue.department = 'Other';

    this.issues.push(issue);
  }

  getIssues(): Issue[] {
    return this.issues;
  }

  getIssuesByDepartment(department: string): Issue[] {
    return this.issues.filter((issue) => issue.department === department);
  }
}
