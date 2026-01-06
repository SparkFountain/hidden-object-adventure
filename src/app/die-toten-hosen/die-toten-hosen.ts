import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faFire,
  faMobileScreen,
  faMosquito,
  faToiletsPortable,
  faComment,
  faExclamation,
  faCompassDrafting,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-die-toten-hosen',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './die-toten-hosen.html',
  styleUrl: './die-toten-hosen.scss',
})
export class DieTotenHosenComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Die Toten Hosen',
      backgroundUrl: 'die-toten-hosen.jpg',
      objects: [
        {
          name: 'Flamme',
          icon: faFire,
          size: '2x',
          style: {
            top: 325,
            left: 249,
            opacity: 0.6,
            transform: 'rotate(340deg)',
          },
          classes: ['blue', 'circle-shadow-light'],
        },
        {
          name: 'Handy',
          icon: faMobileScreen,
          size: '1x',
          style: {
            top: 127,
            left: 261,
            opacity: 1,
            transform: 'rotate(30deg)',
          },
          classes: ['black'],
        },
        {
          name: 'Moskito',
          icon: faMosquito,
          size: '2x',
          style: {
            top: 320,
            left: 30,
            opacity: 0.85,
            transform: 'rotate(30deg)',
          },
          classes: ['green-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Dixi-Toiletten',
          icon: faToiletsPortable,
          size: '2x',
          style: {
            top: 120,
            left: 45,
            opacity: 0.85,
            transform: 'rotate(0deg)',
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Sprechblase',
          icon: faComment,
          size: '4x',
          style: {
            top: 123,
            left: 107,
            opacity: 0.5,
            transform: 'rotate(0deg)',
          },
          classes: ['green', 'circle-shadow-light'],
        },
        {
          name: 'Ausrufezeichen',
          icon: faExclamation,
          size: '2x',
          style: {
            top: 137,
            left: 127,
            opacity: 1,
            transform: 'rotate(0deg)',
          },
          classes: ['black'],
        },
        {
          name: 'Zirkel',
          icon: faCompassDrafting,
          size: '1x',
          style: {
            top: 149,
            left: 309,
            opacity: 1,
            transform: 'rotate(0deg)',
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
