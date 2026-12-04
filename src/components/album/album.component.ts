import {Component, inject} from '@angular/core';
import {Dialog} from "@angular/cdk/dialog";
import {SoundcloudDialogComponent, SoundcloudDialogData} from "../../components/soundcloud-dialog/soundcloud-dialog.component";
import {findRelease} from "../../data/releases";

@Component({
  selector: 'app-album',
  standalone: true,
  imports: [],
  templateUrl: './album.component.html',
  styleUrl: './album.component.scss'
})
export class AlbumComponent {
  dialog = inject(Dialog);

  openAlbum(albumId: string) {
    const release = findRelease(albumId);
    this.dialog.open<unknown, SoundcloudDialogData>(SoundcloudDialogComponent, {
      data: {title: release.playerTitle, soundcloudUrl: release.soundcloudUrl}
    });
  }
}
