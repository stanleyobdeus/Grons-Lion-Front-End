import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { DashboardComponent } from './dashboard.component';

@NgModule({
  declarations: [DashboardComponent],
  imports:      [CommonModule, TranslateModule.forChild()],
  exports:      [DashboardComponent],
})
export class DashboardModule {}
