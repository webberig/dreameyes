import {Component, inject} from '@angular/core';
import {DIALOG_DATA, DialogRef} from "@angular/cdk/dialog";
import {DomSanitizer} from "@angular/platform-browser";

export interface SoundcloudDialogData {
  title: string;
  soundcloudUrl: string;
}

const WIDGET_PARAMS = 'color=%23FF6A13&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false';

@Component({
  selector: 'app-soundcloud-dialog',
  standalone: true,
  imports: [],
  templateUrl: './soundcloud-dialog.component.html',
  styleUrl: './soundcloud-dialog.component.scss'
})
export class SoundcloudDialogComponent {
  private dialog = inject(DialogRef);
  private data: SoundcloudDialogData = inject(DIALOG_DATA);

  readonly title = this.data.title;
  readonly src = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    `https://w.soundcloud.com/player/?url=${encodeURIComponent(this.data.soundcloudUrl)}&${WIDGET_PARAMS}`
  );

  close() {
    this.dialog.close();
  }
}
