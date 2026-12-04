import {Component} from '@angular/core';
import {AboutComponent} from "../../components/about/about.component";
import {BandComponent} from "../../components/band/band.component";
import {ContactComponent} from "../../components/contact/contact.component";
import {CreditsComponent} from "../../components/credits/credits.component";
import {MusicComponent} from "../../components/music/music.component";
import {NavComponent} from "../../components/nav/nav.component";
import {SplashComponent} from "../../components/splash/splash.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    AboutComponent,
    BandComponent,
    ContactComponent,
    CreditsComponent,
    MusicComponent,
    NavComponent,
    SplashComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
}
