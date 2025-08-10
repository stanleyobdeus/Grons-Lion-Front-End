import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MdbFileUploadModule } from 'mdb-angular-file-upload';

@NgModule({
  declarations: [],
  imports: [MdbFileUploadModule, ReactiveFormsModule, CommonModule],
  exports: [],
})
export class SharedModule {}
