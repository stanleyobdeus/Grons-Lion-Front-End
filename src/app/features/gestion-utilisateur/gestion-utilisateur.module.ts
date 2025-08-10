import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MdbModalModule } from 'mdb-angular-ui-kit/modal';
import { MdbTooltipModule } from 'mdb-angular-ui-kit/tooltip';
import { DialogModule } from 'src/app/shared/composants/dialog/dialog.module';
import { GestionUtilisateurComponent } from './gestion-utilisateur.component';

@NgModule({
  declarations: [GestionUtilisateurComponent],
  imports: [
    CommonModule,
    FormsModule,
    MdbModalModule,
    MdbTooltipModule,
    DialogModule,
    TranslateModule.forChild(),
  ],
  exports: [GestionUtilisateurComponent],
})
export class GestionUtilisateurModule {}
