import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { MdbNotificationModule } from 'mdb-angular-ui-kit/notification';
import { MdbTooltipModule } from 'mdb-angular-ui-kit/tooltip';
import { AddAnimalComponent } from './add-animal/add-animal.component';
import { AnimalToastComponent } from './animal-toast/animal-toast.component';
import { ListCageComponent } from './list-cage/list-cage.component';
import { SaveCageComponent } from './save-cage/save-cage.component';

@NgModule({
  declarations: [ListCageComponent, SaveCageComponent, AddAnimalComponent, AnimalToastComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MdbModalModule,
    MdbNotificationModule,
    MdbTooltipModule,
    TranslateModule.forChild(),
  ],
  exports: [ListCageComponent],
})
export class CageModule {}
