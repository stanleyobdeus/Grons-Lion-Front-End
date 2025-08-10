import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AnimalModule } from './animal/animal.module';
import { CageModule } from './cage/cage.module';
import { FamerdModule } from './famer/famer.module';
import { GestionUtilisateurModule } from './gestion-utilisateur/gestion-utilisateur.module';
import { ProfileModule } from './profile/profile.module';
import { WorkerModule } from './worker/worker.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, FamerdModule, WorkerModule, ProfileModule, GestionUtilisateurModule, CageModule, AnimalModule],
  exports: [FamerdModule, WorkerModule, ProfileModule, GestionUtilisateurModule, CageModule, AnimalModule],
})
export class FeaturesModule {}
