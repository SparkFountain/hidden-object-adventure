import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faLifeRing,
  faRoadBarrier,
  faScaleUnbalanced,
  faSignature,
  faSignsPost,
  faSyringe,
  faTooth,
} from '@fortawesome/free-solid-svg-icons';
import { SceneComponent } from '../scene/scene';

@Component({
  selector: 'app-oelmassage',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './oelmassage.html',
  styleUrl: './oelmassage.scss',
})
export class OelmassageComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Ölmassage',
      backgroundUrl: 'oelmassage.jpg',
      objects: [
        {
          name: 'Rettungsring',
          icon: faLifeRing,
          size: '2x',
          style: {
            top: 80,
            left: 190,
            opacity: 0.7,
            transform: 'rotate(350deg)',
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
        {
          name: 'Straßensperre',
          icon: faRoadBarrier,
          size: '8x',
          style: {
            top: 111,
            left: 160,
            opacity: 0.33,
            transform: 'rotate(3deg)',
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Balkenwaage',
          icon: faScaleUnbalanced,
          size: '2x',
          style: {
            top: 285,
            left: 154,
            opacity: 0.89,
            transform: 'rotate(358deg)',
          },
          classes: ['black'],
        },
        {
          name: 'Unterschrift',
          icon: faSignature,
          size: '3x',
          style: {
            top: 415,
            left: 134,
            opacity: 0.59,
            transform: 'rotate(29deg)',
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
        {
          name: 'Wegweiser',
          icon: faSignsPost,
          size: '4x',
          style: {
            top: 115,
            left: 50,
            opacity: 0.43,
            transform: 'rotate(358deg)',
          },
          classes: ['green', 'circle-shadow-dark'],
        },
        {
          name: 'Spritze',
          icon: faSyringe,
          size: '1x',
          style: {
            top: 190,
            left: 215,
            opacity: 1,
            transform: 'rotate(135deg)',
          },
          classes: ['blue-dark', 'circle-shadow-light'],
        },
        {
          name: 'Zahn',
          icon: faTooth,
          size: '2x',
          style: {
            top: 243,
            left: 153,
            opacity: 0.6,
            transform: 'rotate(300deg)',
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
