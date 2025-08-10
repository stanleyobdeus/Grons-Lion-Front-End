import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { DialogComponent } from './dialog.component';

@NgModule({
  declarations: [DialogComponent],
  imports: [CommonModule, MdbModalModule, TranslateModule.forChild()],
  exports: [DialogComponent],
})
export class DialogModule {}
