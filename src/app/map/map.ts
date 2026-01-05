import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faParachuteBox,
  faChampagneGlasses,
  faPeopleCarryBox,
  faGuitar,
  faSpa,
  faRing,
  faUmbrellaBeach,
  faSkull,
  faTree,
  faPersonBiking,
  faPersonRunning,
  faPlaneDeparture,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-map',
  imports: [FontAwesomeModule, RouterModule],
  templateUrl: './map.html',
  styleUrl: './map.scss',
})
export class MapComponent {
  // FontAwesome icons
  faParachuteBox = faParachuteBox;
  faChampagneGlasses = faChampagneGlasses;
  faPeopleCarryBox = faPeopleCarryBox;
  faGuitar = faGuitar;
  faSpa = faSpa;
  faRing = faRing;
  faUmbrellaBeach = faUmbrellaBeach;
  faSkull = faSkull;
  faTree = faTree;
  faPersonBiking = faPersonBiking;
  faPersonRunning = faPersonRunning;
  faPlaneDeparture = faPlaneDeparture;
}
