import {Component, inject} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {AlbumComponent} from "../../components/album/album.component";
import {findRelease} from "../../data/releases";

/** Standalone share page for a single release; the release id comes from the route data. */
@Component({
  selector: 'app-release-page',
  standalone: true,
  imports: [AlbumComponent],
  template: '<app-album [release]="release"></app-album>',
  styleUrl: './release.component.scss'
})
export class ReleasePageComponent {
  readonly release = findRelease(inject(ActivatedRoute).snapshot.data['releaseId']);
}
