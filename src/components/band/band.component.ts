import {Component} from '@angular/core';
import {RevealDirective} from "../../directives/reveal.directive";

@Component({
  selector: 'app-band',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './band.component.html',
  styleUrl: './band.component.scss'
})
export class BandComponent {
}
