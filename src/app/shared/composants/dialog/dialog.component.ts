import {
  Component,
  EventEmitter,
  Input,
  Output,
  TemplateRef,
} from '@angular/core';
import { MdbModalRef } from 'mdb-angular-ui-kit/modal';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
  standalone: false,
})
export class DialogComponent {
  @Input() title: string = '';
  @Input() content!: TemplateRef<any>;
  @Input() icon: string = 'fa-exclamation-triangle';
  @Input() showBodyIcon: boolean = false;
  @Output() save = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  constructor(public modalRef: MdbModalRef<DialogComponent>) {}

  onSave() {
    this.save.emit();
    this.modalRef.close();
  }

  onCancel() {
    this.cancel.emit();
    this.modalRef.close();
  }
}
