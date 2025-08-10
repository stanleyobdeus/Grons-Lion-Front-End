import { NgModule } from '@angular/core';
import { MdbTreeviewComponent } from './treeview.component';
import { MdbCheckboxModule } from 'mdb-angular-ui-kit/checkbox';
import { CommonModule } from '@angular/common';
import { MdbCollapseModule } from 'mdb-angular-ui-kit/collapse';
import { MdbTreeviewItemComponent } from './treeview-item.component';

@NgModule({
  declarations: [MdbTreeviewComponent, MdbTreeviewItemComponent],
  imports: [CommonModule, MdbCheckboxModule, MdbCollapseModule],
  exports: [MdbTreeviewComponent, MdbTreeviewItemComponent],
})
export class MdbTreeviewModule {}
