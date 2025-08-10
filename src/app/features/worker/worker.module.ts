import { A11yModule } from '@angular/cdk/a11y';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MdbCheckboxModule } from 'mdb-angular-ui-kit/checkbox';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { MdbSelectModule } from 'mdb-angular-ui-kit/select';
import { MdbStepperModule } from 'mdb-angular-ui-kit/stepper';
import { MdbTooltipModule } from 'mdb-angular-ui-kit/tooltip';
import { MdbValidationModule } from 'mdb-angular-ui-kit/validation';
import { DialogModule } from 'src/app/shared/composants/dialog/dialog.module';
import { ListWorkerComponent } from './list-worker/list-worker.component';
import { SaveWorkerComponent } from './save-worker/save-worker.component';

@NgModule({
  declarations: [SaveWorkerComponent, ListWorkerComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    A11yModule,
    MdbFormsModule,
    MdbStepperModule,
    MdbSelectModule,
    MdbValidationModule,
    MdbCheckboxModule,
    MdbModalModule,
    MdbTooltipModule,
    DialogModule,
    TranslateModule.forChild(),
  ],
  exports: [SaveWorkerComponent, ListWorkerComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class WorkerModule {}
