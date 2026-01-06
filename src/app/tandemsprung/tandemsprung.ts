import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faPlantWilt,
  faPaperPlane,
  faAppleWhole,
  faGraduationCap,
  faPuzzlePiece,
  faFishFins,
  faCloudRain,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-church',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './tandemsprung.html',
  styleUrl: './tandemsprung.scss',
})
export class TandemsprungComponent implements OnInit {
  scene!: Scene;
  words!: string[];

  ngOnInit(): void {
    this.words = [];

    this.scene = {
      name: 'Tandemsprung',
      backgroundUrl: 'tandemsprung.jpg',
      objects: [
        {
          name: 'Verwelkte Pflanze',
          icon: faPlantWilt,
          size: '1x',
          style: {
            top: 161,
            left: 27,
            opacity: 1,
          },
          classes: ['green', 'circle-shadow-dark'],
        },
        {
          name: 'Papierflieger',
          icon: faPaperPlane,
          size: '1x',
          style: {
            top: 74,
            left: 195,
            opacity: 0.6,
          },
          classes: ['green', 'circle-shadow-light'],
        },
        {
          name: 'Apfel',
          icon: faAppleWhole,
          size: '2x',
          style: {
            top: 318,
            left: 37,
            opacity: 1,
            transform: 'rotate(25deg)',
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
        {
          name: 'Doktorhut',
          icon: faGraduationCap,
          size: '2x',
          style: {
            top: 60,
            left: 110,
            opacity: 0.15,
            transform: 'rotate(45deg)',
          },
          classes: ['black'],
        },
        {
          name: 'Puzzleteil',
          icon: faPuzzlePiece,
          size: '1x',
          style: {
            top: 325,
            left: 175,
            opacity: 1,
            transform: 'rotate(15deg)',
          },
          classes: ['blue-dark', 'circle-shadow-black'],
        },
        {
          name: 'Fisch',
          icon: faFishFins,
          size: '1x',
          style: {
            top: 400,
            left: 133,
            opacity: 1,
            transform: 'rotate(75deg)',
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Regenwolke',
          icon: faCloudRain,
          size: '3x',
          style: {
            top: 90,
            left: 303,
            opacity: 0.15,
            transform: 'rotate(355deg)',
          },
          classes: ['blue-dark', 'circle-shadow-light'],
        },
      ],
    };
  }
}
