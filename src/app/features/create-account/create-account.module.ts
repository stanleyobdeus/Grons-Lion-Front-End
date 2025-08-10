import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbSelectModule } from 'mdb-angular-ui-kit/select';
import { MdbValidationModule } from 'mdb-angular-ui-kit/validation';
import { CreateAccountComponent } from './create-account.component';

@NgModule({
  declarations: [CreateAccountComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MdbFormsModule,
    MdbSelectModule,
    MdbValidationModule,
  ],
  exports: [CreateAccountComponent],
})
export class CreateAccountModule {}
