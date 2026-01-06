import { Component, OnInit } from '@angular/core';
import { Scene } from '../interfaces/scene.interface';
import { SceneComponent } from '../scene/scene';
import { RouterModule } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faCakeCandles,
  faHome,
  faCloud,
  faSun,
  faCarSide,
  faTruckMonster,
  faHiking,
  faHorse,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-welcome',
  imports: [SceneComponent, RouterModule, FontAwesomeModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class WelcomeComponent implements OnInit {
  scene!: Scene;

  // FontAwesome icons
  faCakeCandles = faCakeCandles;

  ngOnInit(): void {
    this.scene = {
      name: 'Happy Birthday',
      backgroundUrl: 'welcome.jpg',
      decoration: [],
    };
  }
}
