import { Component } from '@angular/core';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';
import { AnimalDto } from '../animal.model';

@Component({
  selector: 'app-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss'],
  standalone: false,
})
export class AnimalDetailComponent {
  animal: AnimalDto = {} as AnimalDto;

  constructor(public modalRef: MdbModalRef<AnimalDetailComponent>) {}

  get sexIcon(): string {
    return this.animal.sexe === 'Male' ? 'fa-mars' : this.animal.sexe === 'Female' ? 'fa-venus' : 'fa-genderless';
  }

  get sexClass(): string {
    return this.animal.sexe === 'Male' ? 'male' : this.animal.sexe === 'Female' ? 'female' : '';
  }
}
