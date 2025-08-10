import { Component, inject, OnInit } from '@angular/core';
import { UserProfileDto } from './profile.model';
import { ProfileService } from './profile.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
  standalone: false,
})
export class ProfileComponent implements OnInit {
  private readonly profileService = inject(ProfileService);

  profile: UserProfileDto | null = null;
  loading = true;
  error = false;
  photoUrl: string | null = null;

  get initials(): string {
    if (!this.profile) return '?';
    const f = this.profile.firstName?.charAt(0)?.toUpperCase() || '';
    const l = this.profile.lastName?.charAt(0)?.toUpperCase() || '';
    return f + l || this.profile.username?.charAt(0)?.toUpperCase() || '?';
  }

  get fullName(): string {
    if (!this.profile) return '';
    return (
      [this.profile.firstName, this.profile.lastName]
        .filter(Boolean)
        .join(' ') || this.profile.username
    );
  }

  ngOnInit(): void {
    const stored = localStorage.getItem('user');
    const username = stored ? JSON.parse(stored).username : null;

    if (!username) {
      this.error = true;
      this.loading = false;
      return;
    }

    this.profileService.getProfile(username).subscribe({
      next: (data) => {
        this.profile = data;
        this.photoUrl = this.buildPhotoUrl(data);
        this.loading = false;
      },
      error: (err) => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  private buildPhotoUrl(profile: UserProfileDto): string | null {
    const img = profile.photo?.image;
    if (!img) return null;
    if (typeof img === 'string') {
      return `data:${profile.photo?.contentype || 'image/jpeg'};base64,${img}`;
    }
    if (Array.isArray(img) && img.length > 0) {
      const bytes = new Uint8Array(img as number[]);
      let binary = '';
      bytes.forEach((b) => (binary += String.fromCharCode(b)));
      return `data:${profile.photo?.contentype || 'image/jpeg'};base64,${btoa(binary)}`;
    }
    return null;
  }
}
