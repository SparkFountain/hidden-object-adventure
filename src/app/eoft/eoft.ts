import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faPersonSwimming,
  faSun,
  faPersonDigging,
  faPersonSkiingNordic,
  faStopwatch,
  faShoePrints,
  faVolcano,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-eoft',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './eoft.html',
  styleUrl: './eoft.scss',
})
export class EoftComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'EOFT',
      backgroundUrl: 'eoft.jpg',
      objects: [
        {
          name: 'Schwimmer',
          icon: faPersonSwimming,
          size: '5x',
          style: {
            top: 364,
            left: 5,
            transform: 'rotate(-2deg)',
            opacity: 0.66,
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
        {
          name: 'Sonne',
          icon: faSun,
          size: '3x',
          style: {
            top: 10,
            left: 170,
            transform: 'rotate(-2deg)',
            opacity: 0.33,
          },
          classes: ['blue', 'circle-shadow-light'],
        },
        {
          name: 'Bauarbeiter',
          icon: faPersonDigging,
          size: '3x',
          style: {
            top: 400,
            left: 290,
            transform: 'rotate(-2deg)',
            opacity: 0.55,
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Skifahrer',
          icon: faPersonSkiingNordic,
          size: '1x',
          style: {
            top: 54,
            left: 295,
            transform: 'rotate(320deg)',
            opacity: 0.7,
          },
          classes: ['green', 'circle-shadow-light'],
        },
        {
          name: 'Stoppuhr',
          icon: faStopwatch,
          size: '3x',
          style: {
            top: 206,
            left: 144,
            transform: 'rotate(4deg)',
            opacity: 1,
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Schuhspuren',
          icon: faShoePrints,
          size: '1x',
          style: {
            top: 96,
            left: 169,
            transform: 'rotate(270deg)',
            opacity: 1,
          },
          classes: ['white', 'circle-shadow-light'],
        },
        {
          name: 'Vulkan',
          icon: faVolcano,
          size: '4x',
          style: {
            top: 205,
            left: -3,
            transform: 'rotate(0deg)',
            opacity: 0.9,
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
      ],
    };
  }
}
