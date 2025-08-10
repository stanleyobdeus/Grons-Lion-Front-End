import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MdbFileUploadModule } from 'mdb-angular-file-upload';
import { FileUploadWrapperComponent } from './file-upload-wrapper.component';

import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  declarations: [FileUploadWrapperComponent],
  imports: [CommonModule, ReactiveFormsModule, MdbFileUploadModule],
  exports: [FileUploadWrapperComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class FileUploadWrapperModule {}
