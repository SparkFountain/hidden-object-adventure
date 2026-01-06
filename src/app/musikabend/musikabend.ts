import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faDrum,
  faPanorama,
  faRadio,
  faLightbulb,
  faFireExtinguisher,
  faCrosshairs,
  faKey,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-musikabend',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './musikabend.html',
  styleUrl: './musikabend.scss',
})
export class MusikabendComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Musikabend',
      backgroundUrl: 'musikabend.jpg',
      objects: [
        {
          name: 'Trommel',
          icon: faDrum,
          size: '2x',
          style: {
            top: 157,
            left: 222,
            opacity: 0.33,
          },
          classes: ['blue', 'circle-shadow-light'],
        },
        {
          name: 'Panorama-Bild',
          icon: faPanorama,
          size: '4x',
          style: {
            top: 35,
            left: 132,
            opacity: 0.5,
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Radio',
          icon: faRadio,
          size: '1x',
          style: {
            top: 115,
            left: 35,
            opacity: 1,
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
        {
          name: 'Glühbirne',
          icon: faLightbulb,
          size: '1x',
          style: {
            top: 79,
            left: 74,
            opacity: 0.7,
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Feuerlöscher',
          icon: faFireExtinguisher,
          size: '3x',
          style: {
            top: 380,
            left: 274,
            opacity: 0.8,
            transform: 'rotate(8deg)',
          },
          classes: ['blue-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Fadenkreuz',
          icon: faCrosshairs,
          size: '2x',
          style: {
            top: 295,
            left: 51,
            opacity: 1,
            transform: 'rotate(352deg)',
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Schlüssel',
          icon: faKey,
          size: '1x',
          style: {
            top: 428,
            left: 177,
            opacity: 1,
            transform: 'rotate(199deg)',
          },
          classes: ['green-dark', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
