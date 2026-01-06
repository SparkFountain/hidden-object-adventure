import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faWineBottle,
  faFeatherPointed,
  faHeart,
  faMeteor,
  faTents,
  faTrash,
  faChartPie,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-polterabend',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './polterabend.html',
  styleUrl: './polterabend.scss',
})
export class PolterabendComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Polterabend',
      backgroundUrl: 'polterabend.jpg',
      objects: [
        {
          name: 'Weinflasche',
          icon: faWineBottle,
          size: '3x',
          style: {
            top: 314,
            left: 42,
            opacity: 0.75,
            transform: 'rotate(57deg)',
          },
          classes: ['green', 'circle-shadow-dark'],
        },
        {
          name: 'Feder',
          icon: faFeatherPointed,
          size: '2x',
          style: {
            top: 90,
            left: 292,
            opacity: 0.85,
            transform: 'rotate(30deg)',
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Herz',
          icon: faHeart,
          size: '2x',
          style: {
            top: 340,
            left: 182,
            opacity: 1,
            transform: 'rotate(45deg)',
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Meteorit',
          icon: faMeteor,
          size: '2x',
          style: {
            top: 145,
            left: 67,
            opacity: 0.6,
            transform: 'rotate(270deg)',
          },
          classes: ['blue-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Zelte',
          icon: faTents,
          size: '5x',
          style: {
            top: 163,
            left: 157,
            opacity: 0.3,
            transform: 'rotate(0deg)',
          },
          classes: ['grey'],
        },
        {
          name: 'Mülleimer',
          icon: faTrash,
          size: '2x',
          style: {
            top: 272,
            left: 255,
            opacity: 1,
            transform: 'rotate(5deg)',
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Tortendiagramm',
          icon: faChartPie,
          size: '2x',
          style: {
            top: 218,
            left: 40,
            opacity: 0.8,
            transform: 'rotate(270deg)',
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
