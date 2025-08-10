import { Component } from '@angular/core';
import { MdbMapMarker } from 'mdb-angular-vector-maps';

@Component({
  selector: 'app-map',
  standalone: false,
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss',
})
export class MapComponent {
  pins: MdbMapMarker[] = [
    {
      type: 'pin',
      x: 474,
      y: 294,
      label: 'London',
    },
  ];

  activePin = 'London';

  updateActivePin(label: string, x: number, y: number) {
    this.activePin = label;
    this.pins = [
      {
        type: 'pin',
        x,
        y,
        label,
      },
    ];
  }
}
