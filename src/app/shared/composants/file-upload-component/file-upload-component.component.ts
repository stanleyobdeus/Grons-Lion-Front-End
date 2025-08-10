import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'gros-lion-file-upload',
  templateUrl: './file-upload-component.component.html',
  styleUrls: ['./file-upload-component.component.scss'],
  standalone: false,
})
export class FileUploadComponent {
  @Input() mode: 'dropzone' | 'avatar' = 'dropzone';
  @Input() defaultMsg = 'Téléverser un fichier';
  @Input() avatarPreview: string | null = null;

  @Output() fileAdded = new EventEmitter<File>();
  @Output() fileRemoved = new EventEmitter<void>();

  selectedFile: File | null = null;

  onFileSelected(files: any) {
    const file = files;
    if (file) {
      this.selectedFile = file;
      this.fileAdded.emit(file);
    }
  }

  removeFile() {
    this.selectedFile = null;
    this.avatarPreview = null;
    this.fileRemoved.emit();
  }
}
