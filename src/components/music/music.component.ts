import {Component, inject} from '@angular/core';
import {Dialog} from "@angular/cdk/dialog";
import {SoundcloudDialogComponent} from "../soundcloud-dialog/soundcloud-dialog.component";
import {RevealDirective} from "../../directives/reveal.directive";

interface StreamingLink {
  name: string;
  icon: string;
  url: string;
}

const TRACK_TITLES = [
  'After the Storm',
  'Emperor of China',
  '12-string',
  'Hide Away',
  'Love is all I need',
  'Dream Eyes',
  'Don\'t let the demons get through',
  'Jimmy Guitar',
  'Judgement on strike',
  'The Journey',
  'Think of me once',
  'Wandering Soul',
];

@Component({
  selector: 'app-music',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './music.component.html',
  styleUrl: './music.component.scss'
})
export class MusicComponent {
  private dialog = inject(Dialog);

  readonly tracks = TRACK_TITLES.map((title, i) => ({
    no: String(i + 1).padStart(2, '0'),
    title,
  }));

  readonly links: StreamingLink[] = [
    {name: 'Spotify', icon: '/img/social/spotify.svg', url: 'https://open.spotify.com/album/1lLcviN7Ds8NVHzjktgNJV?si=Z0nZ6BAaQqe2bRZGzuBAyA'},
    {name: 'Apple Music', icon: '/img/social/apple-music.svg', url: 'https://music.apple.com/us/album/cupids-bow/1799389188'},
    {name: 'Amazon Music', icon: '/img/social/amazon-logo.svg', url: 'https://music.amazon.com/albums/B0DYY9D2YQ'},
    {name: 'Deezer', icon: '/img/social/deezer.svg', url: 'https://www.deezer.com/en/album/720654991'},
    {name: 'Tidal', icon: '/img/social/tidal-logo.svg', url: 'https://listen.tidal.com/album/421223480'},
  ];

  openPlayer() {
    this.dialog.open(SoundcloudDialogComponent, {
      data: {albumId: 'cupids-bow'}
    });
  }
}
