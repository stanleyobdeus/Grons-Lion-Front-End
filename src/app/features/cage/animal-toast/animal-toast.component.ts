import { Component, OnInit } from '@angular/core';
import { MdbNotificationRef } from 'mdb-angular-ui-kit/notification';

@Component({
  selector: 'app-animal-toast',
  templateUrl: './animal-toast.component.html',
  styleUrls: ['./animal-toast.component.scss'],
  standalone: false,
})
export class AnimalToastComponent implements OnInit {
  cageName: string = '';

  progress = 100;
  private interval: any;
  private readonly duration = 3000;

  constructor(public notificationRef: MdbNotificationRef<AnimalToastComponent>) {}

  ngOnInit(): void {
    const step = 50;
    const decrement = (step / this.duration) * 100;
    this.interval = setInterval(() => {
      this.progress -= decrement;
      if (this.progress <= 0) {
        this.progress = 0;
        clearInterval(this.interval);
      }
    }, step);
  }

  close(): void {
    clearInterval(this.interval);
    this.notificationRef.close();
  }
}
