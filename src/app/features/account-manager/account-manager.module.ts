import { A11yModule } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MdbFileUploadModule } from 'mdb-angular-file-upload';
import { MdbCheckboxModule } from 'mdb-angular-ui-kit/checkbox';
import { MdbDatepickerModule } from 'mdb-angular-ui-kit/datepicker';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { MdbNotificationModule } from 'mdb-angular-ui-kit/notification';
import { MdbPopconfirmModule } from 'mdb-angular-ui-kit/popconfirm';
import { MdbSelectModule } from 'mdb-angular-ui-kit/select';
import { MdbStepperModule } from 'mdb-angular-ui-kit/stepper';
import { MdbValidationModule } from 'mdb-angular-ui-kit/validation';
import { DialogModule } from 'src/app/shared/composants/dialog/dialog.module';
import { FileUploadWrapperModule } from 'src/app/shared/composants/file-upload-wrapper/file-upload-wrapper.module';
import { UserCreateComponent } from './user-create/user-create.component';

@NgModule({
  declarations: [UserCreateComponent],
  imports: [
    CommonModule,
    MdbValidationModule,
    ReactiveFormsModule,
    CommonModule,
    MdbFormsModule,
    TranslateModule.forChild(),
    MdbStepperModule,
    MdbDatepickerModule,
    MdbSelectModule,
    FormsModule,
    MdbFileUploadModule,
    FileUploadWrapperModule,
    FormsModule,
    A11yModule,
    MdbModalModule, // For examples with Modal
    MdbNotificationModule, // For examples with Notification
    MdbPopconfirmModule, // For examples with Popconfirm
    MdbCheckboxModule,
    DialogModule,
  ],
  exports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AccountManagerModule {}
