import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faFlag,
  faPizzaSlice,
  faWineGlass,
  faHorseHead,
  faHatCowboy,
  faGopuram,
  faAt,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-igloo',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './reisemesse.html',
  styleUrl: './reisemesse.scss',
})
export class ReisemesseComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Reisemesse',
      backgroundUrl: 'reisemesse.jpg',
      objects: [
        {
          name: 'Flagge',
          icon: faFlag,
          size: '1x',
          style: {
            top: 70,
            left: 195,
          },
          classes: ['green', 'circle-shadow-dark'],
        },
        {
          name: 'Pizza-Stück',
          icon: faPizzaSlice,
          size: '2x',
          style: {
            top: 320,
            left: 215,
            transform: 'rotate(0deg)',
            opacity: 1,
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Weinglas',
          icon: faWineGlass,
          size: '2x',
          style: {
            top: 405,
            left: 105,
            transform: 'rotate(10deg)',
            opacity: 1,
          },
          classes: ['blue-dark', 'circle-shadow-light'],
        },
        {
          name: 'Pferdekopf',
          icon: faHorseHead,
          size: '2x',
          style: {
            top: 140,
            left: 165,
            transform: 'rotate(6deg)',
            opacity: 1,
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
        {
          name: 'Cowboy-Hut',
          icon: faHatCowboy,
          size: '3x',
          style: {
            top: 185,
            left: 278,
            transform: 'rotate(350deg)',
            opacity: 1,
          },
          classes: ['black', 'circle-shadow-light'],
        },
        {
          name: 'Burg',
          icon: faGopuram,
          size: '3x',
          style: {
            top: 152,
            left: 4,
            transform: 'rotate(2deg)',
            opacity: 1,
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
        {
          name: '@-Zeichen',
          icon: faAt,
          size: '2x',
          style: {
            top: 125,
            left: 295,
            transform: 'rotate(350deg)',
            opacity: 1,
          },
          classes: ['grey', 'circle-shadow-dark'],
        },
      ],
    };
  }
}
