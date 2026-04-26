import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/authentification.guard';
import { UserCreateComponent } from './features/account-manager/user-create/user-create.component';
import { ListAnimalComponent } from './features/animal/list-animal/list-animal.component';
import { ListCouplingComponent } from './features/coupling/list-coupling/list-coupling.component';
import { ListCageComponent } from './features/cage/list-cage/list-cage.component';
import { CreateAccountComponent } from './features/create-account/create-account.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ListFamerComponent } from './features/famer/list-famer/list-famer.component';
import { SaveFamerComponent } from './features/famer/savefamer/save-famer.component';
import { GestionUtilisateurComponent } from './features/gestion-utilisateur/gestion-utilisateur.component';
import { ProfileComponent } from './features/profile/profile.component';
import { ListWorkerComponent } from './features/worker/list-worker/list-worker.component';
import { SaveWorkerComponent } from './features/worker/save-worker/save-worker.component';

export const APP_ROUTES: Routes = [
  { path: 'save-famer', component: SaveFamerComponent },
  { path: 'create-account', component: CreateAccountComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'list-famer', component: ListFamerComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'gestion-utilisateur', component: GestionUtilisateurComponent },
    ],
  },
  {
    path: 'account',
    canActivate: [AuthGuard],
    children: [
      { path: 'create-user/:famerId', component: UserCreateComponent },
    ],
  },
  {
    path: 'worker',
    canActivate: [AuthGuard],
    children: [
      { path: 'save', component: SaveWorkerComponent },
      { path: 'list', component: ListWorkerComponent },
    ],
  },
  {
    path: 'cage',
    canActivate: [AuthGuard],
    children: [
      { path: 'list', component: ListCageComponent },
    ],
  },
  {
    path: 'animal',
    canActivate: [AuthGuard],
    children: [
      { path: 'list', component: ListAnimalComponent },
    ],
  },
  {
    path: 'couple',
    canActivate: [AuthGuard],
    children: [
      { path: 'list', component: ListCouplingComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(APP_ROUTES)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
