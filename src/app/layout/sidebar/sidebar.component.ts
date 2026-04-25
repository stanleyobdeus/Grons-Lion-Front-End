import { Component, inject } from '@angular/core';
import { MdbModalService } from 'mdb-angular-ui-kit/modal';
import { CrossingComponent } from '../../features/animal/crossing/crossing.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: false,
})
export class SidebarComponent {
  private readonly modalService = inject(MdbModalService);

  openCrossing(): void {
    this.modalService.open(CrossingComponent, {
      modalClass: 'modal-dialog-centered modal-lg',
    });
  }
}
