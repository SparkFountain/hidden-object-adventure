import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faChampagneGlasses,
  faStar,
  faWandSparkles,
  faBabyCarriage,
  faUmbrella,
  fa8,
  faBagShopping,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-hochzeit',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './hochzeit.html',
  styleUrl: './hochzeit.scss',
})
export class HochzeitComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Hochzeit',
      backgroundUrl: 'hochzeit.jpg',
      objects: [
        {
          name: 'Sektgläser',
          icon: faChampagneGlasses,
          size: '2x',
          style: {
            top: 90,
            left: 45,
            transform: 'rotate(0deg)',
            opacity: 0.66,
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Stern',
          icon: faStar,
          size: '1x',
          style: {
            top: 427,
            left: 50,
            transform: 'rotate(21deg)',
            opacity: 1,
          },
          classes: ['blue-dark', 'circle-shadow-light'],
        },
        {
          name: 'Zauberstab',
          icon: faWandSparkles,
          size: '2x',
          style: {
            top: 83,
            left: 280,
            transform: 'rotate(340deg)',
            opacity: 1,
          },
          classes: ['green-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Kinderwagen',
          icon: faBabyCarriage,
          size: '3x',
          style: {
            top: 293,
            left: 38,
            transform: 'rotate(30deg)',
            opacity: 1,
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Regenschirm',
          icon: faUmbrella,
          size: '7x',
          style: {
            top: 33,
            left: 89,
            transform: 'rotate(7deg)',
            opacity: 0.9,
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Acht',
          icon: fa8,
          size: '2x',
          style: {
            top: 288,
            left: 303,
            transform: 'rotate(351deg)',
            opacity: 1,
          },
          classes: ['green', 'circle-shadow-dark'],
        },
        {
          name: 'Handtasche',
          icon: faBagShopping,
          size: '2x',
          style: {
            top: 202,
            left: 278,
            transform: 'rotate(11deg)',
            opacity: 0.5,
          },
          classes: ['blue-dark', 'circle-shadow-light'],
        },
      ],
    };
  }
}
