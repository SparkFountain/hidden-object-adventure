import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faVolleyballBall,
  faMartiniGlassCitrus,
  faUmbrellaBeach,
  faShower,
  faSailboat,
  faThumbsUp,
  faRadiation,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-flitterwochen',
  imports: [SceneComponent, FontAwesomeModule],
  templateUrl: './flitterwochen.html',
  styleUrl: './flitterwochen.scss',
})
export class FlitterwochenComponent implements OnInit {
  scene!: Scene;

  ngOnInit(): void {
    this.scene = {
      name: 'Flitterwochen',
      backgroundUrl: 'flitterwochen.jpg',
      objects: [
        {
          name: 'Volleyball',
          icon: faVolleyballBall,
          size: '2x',
          style: {
            top: 333,
            left: 29,
            opacity: 1,
          },
          classes: ['green', 'circle-shadow-light'],
        },
        {
          name: 'Cocktail-Glas',
          icon: faMartiniGlassCitrus,
          size: '2x',
          style: {
            top: 92,
            left: 271,
            opacity: 0.6,
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
        {
          name: 'Strandschirm',
          icon: faUmbrellaBeach,
          size: '1x',
          style: {
            top: 292,
            left: 55,
            opacity: 1,
          },
          classes: ['black', 'circle-shadow-dark'],
        },
        {
          name: 'Dusche',
          icon: faShower,
          size: '5x',
          style: {
            top: 232,
            left: 245,
            opacity: 0.4,
            transform: 'rotate(14deg)',
          },
          classes: ['blue', 'circle-shadow-dark'],
        },
        {
          name: 'Segelboot',
          icon: faSailboat,
          size: '1x',
          style: {
            top: 152,
            left: 282,
            opacity: 1,
            transform: 'rotate(353deg)',
          },
          classes: ['blue-dark', 'circle-shadow-dark'],
        },
        {
          name: 'Daumen hoch',
          icon: faThumbsUp,
          size: '3x',
          style: {
            top: 39,
            left: 58,
            opacity: 0.6,
            transform: 'rotate(353deg)',
          },
          classes: ['white', 'circle-shadow-dark'],
        },
        {
          name: 'Strahlungssymbol',
          icon: faRadiation,
          size: '3x',
          style: {
            top: 139,
            left: 19,
            opacity: 1,
            transform: 'rotate(25deg)',
          },
          classes: ['green-dark', 'circle-shadow-light'],
        },
      ],
    };
  }
}
