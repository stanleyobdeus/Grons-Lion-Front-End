import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MdbVectorMapModule } from 'mdb-angular-vector-maps';
import { MapComponent } from './map.component';

@NgModule({
  declarations: [MapComponent],
  imports: [CommonModule, MdbVectorMapModule, ReactiveFormsModule],
  exports: [MapComponent],
})
export class MapModule {}
