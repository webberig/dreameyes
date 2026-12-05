import {Component, inject, input} from '@angular/core';
import {Dialog} from "@angular/cdk/dialog";
import {SoundcloudDialogComponent, SoundcloudDialogData} from "../../components/soundcloud-dialog/soundcloud-dialog.component";
import {Release} from "../../data/releases";

@Component({
  selector: 'app-album',
  standalone: true,
  imports: [],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent {
  private dialog = inject(Dialog);

  readonly release = input.required<Release>();

  openPlayer() {
    const release = this.release();
    this.dialog.open<unknown, SoundcloudDialogData>(SoundcloudDialogComponent, {
      data: {title: release.playerTitle, soundcloudUrl: release.soundcloudUrl}
    });
  }
}
