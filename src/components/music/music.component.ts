import {Component, inject} from '@angular/core';
import {Dialog} from "@angular/cdk/dialog";
import {SoundcloudDialogComponent, SoundcloudDialogData} from "../soundcloud-dialog/soundcloud-dialog.component";
import {RevealDirective} from "../../directives/reveal.directive";
import {Release, RELEASES} from "../../data/releases";

@Component({
  selector: 'app-music',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './music.component.html',
  styleUrl: './music.component.scss'
})
export class MusicComponent {
  private dialog = inject(Dialog);

  readonly releases = RELEASES;

  trackNo(i: number) {
    return String(i + 1).padStart(2, '0');
  }

  openPlayer(release: Release) {
    this.dialog.open<unknown, SoundcloudDialogData>(SoundcloudDialogComponent, {
      data: {title: release.playerTitle, soundcloudUrl: release.soundcloudUrl}
    });
  }
}
