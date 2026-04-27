import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { AnimalDetailComponent } from './animal-detail/animal-detail.component';
import { CrossingComponent } from './crossing/crossing.component';
import { ListAnimalComponent } from './list-animal/list-animal.component';

@NgModule({
  declarations: [ListAnimalComponent, AnimalDetailComponent, CrossingComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    MdbModalModule,
    TranslateModule.forChild(),
  ],
  exports: [ListAnimalComponent],
})
export class AnimalModule {}
