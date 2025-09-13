import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IssueService } from '../services/issue.service';
import { Issue } from '../models/issue.model';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-citizen',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './citizen.component.html',
  styleUrls: ['./citizen.component.css'],
})
export class CitizenComponent {
  description = '';
  location = '';
  photo: string | null = null;
  category = '';
  otherCategory = '';
  username = '';
  password = '';
  isLoggedIn = false;

  // 🎙 Voice recording state
  isRecording = false;
  mediaRecorder: any;
  audioChunks: any[] = [];
  voiceNote: string | null = null;

  constructor(
    private issueService: IssueService,
    private authService: AuthService
  ) {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.username = user;
      this.isLoggedIn = true;
    }
  }

  // login / register
  register() {
    if (this.authService.register(this.username, this.password)) {
      alert('Registration successful! You can now log in.');
    } else {
      alert('Username already exists!');
    }
  }

  login() {
    if (this.authService.login(this.username, this.password)) {
      this.isLoggedIn = true;
      alert('Login successful!');
    } else {
      alert('Invalid credentials!');
    }
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.username = '';
    this.password = '';
  }

  // image upload
  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => (this.photo = e.target.result);
      reader.readAsDataURL(file);
    }
  }

  checkOther(event: any) {
    if (this.category !== 'Other') this.otherCategory = '';
  }

  // 🎙 start recording
  startRecording() {
    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (event: any) => {
        if (event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        this.voiceNote = audioUrl;
      };

      this.mediaRecorder.start();
      this.isRecording = true;
    });
  }

  // 🎙 stop recording
  stopRecording() {
    if (this.mediaRecorder) {
      this.mediaRecorder.stop();
      this.isRecording = false;
    }
  }

  // submit issue (description OR voice note)
  submitIssue() {
    if ((!this.description && !this.voiceNote) || !this.location) {
      alert('Please provide either description or voice note, and location!');
      return;
    }

    if (!this.photo) {
      alert('Please upload an image!');
      return;
    }

    let finalCategory =
      this.category === 'Other' ? this.otherCategory : this.category;

    const newIssue: Issue = {
      description: this.description || 'Voice Note Only',
      location: this.location,
      photo: this.photo,
      category: finalCategory,
      department: '',
      status: 'Submitted',
      username: this.username,
      voiceNote: this.voiceNote, // ✅ include voice note
    };

    this.issueService.addIssue(newIssue);
    alert('Issue submitted successfully!');

    this.description = '';
    this.location = '';
    this.photo = null;
    this.category = '';
    this.otherCategory = '';
    this.voiceNote = null;
  }

  getMyIssues() {
    return this.issueService
      .getIssues()
      .filter((i) => i.username === this.username);
  }
}
