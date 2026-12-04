import {Component} from '@angular/core';
import {RevealDirective} from "../../directives/reveal.directive";

@Component({
  selector: 'app-credits',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './credits.component.html',
  styleUrl: './credits.component.scss'
})
export class CreditsComponent {
}
