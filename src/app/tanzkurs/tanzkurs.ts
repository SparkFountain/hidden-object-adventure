import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faTractor,
  faUserAstronaut,
  faSuitcaseRolling,
  faSmoking,
  faCrown,
  faEgg,
  faHippo,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-tanzkurs',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './tanzkurs.html',
  styleUrl: './tanzkurs.scss',
})
export class TanzkursComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Tanzkurs',
      backgroundUrl: 'tanzkurs.jpg',
      objects: [
        {
          name: 'LKW',
          icon: faTractor,
          size: '5x',
          style: {
            top: 375,
            left: 5,
            opacity: 0.75,
          },
          classes: ['green-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Astronaut',
          icon: faUserAstronaut,
          size: '3x',
          style: {
            top: 68,
            left: 140,
            opacity: 0.66,
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Rollkoffer',
          icon: faSuitcaseRolling,
          size: '2x',
          style: {
            top: 358,
            left: 263,
            opacity: 1,
            transform: 'rotate(7deg)',
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Zigarette',
          icon: faSmoking,
          size: '1x',
          style: {
            top: 209,
            left: 240,
            opacity: 0.8,
            transform: 'rotate(330deg)',
          },
          classes: ['white', 'circle-shadow-black'],
        },
        {
          name: 'Krone',
          icon: faCrown,
          size: '3x',
          style: {
            top: 127,
            left: 107,
            opacity: 0.85,
            transform: 'rotate(335deg)',
          },
          classes: ['blue', 'circle-shadow-light'],
        },
        {
          name: 'Hühnerei',
          icon: faEgg,
          size: '3x',
          style: {
            top: 65,
            left: 236,
            opacity: 0.65,
            transform: 'rotate(339deg)',
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Nilpferd',
          icon: faHippo,
          size: '1x',
          style: {
            top: 354,
            left: 118,
            opacity: 0.55,
            transform: 'rotate(285deg)',
          },
          classes: ['blue-dark', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
