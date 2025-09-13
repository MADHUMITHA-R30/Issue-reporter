import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IssueService } from '../services/issue.service';
import { Issue } from '../models/issue.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css'],
})
export class AdminComponent {
  passwordInput = '';
  isLoggedIn = false;
  filterDept = '';

  constructor(public issueService: IssueService) {}

  login() {
    if (this.passwordInput === 'admin123') {
      // simple password
      this.isLoggedIn = true;
    } else {
      alert('Incorrect password!');
    }
  }

  getFilteredIssues() {
    if (!this.filterDept) return this.issueService.getIssues();
    return this.issueService.getIssuesByDepartment(this.filterDept);
  }

  updateStatus(issue: Issue, status: string) {
    issue.status = status;
  }

  onBeforePhoto(issue: Issue, event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => (issue.beforePhoto = e.target.result);
      reader.readAsDataURL(file);
    }
  }

  onAfterPhoto(issue: Issue, event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => (issue.afterPhoto = e.target.result);
      reader.readAsDataURL(file);
    }
  }
}
