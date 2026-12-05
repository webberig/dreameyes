import {Routes} from '@angular/router';
import {HomeComponent} from "../pages/home/home.component";
import {ReleasePageComponent} from "../pages/release/release.component";

export const routes: Routes = [
  {
    path: "",
    component: HomeComponent,
  },
  {
    path: "cupids-bow",
    component: ReleasePageComponent,
    title: "Cupid's bow — Dream Eyes",
    data: {releaseId: 'cupids-bow'},
  },
  {
    path: "inner-light",
    component: ReleasePageComponent,
    title: "Inner Light — Dream Eyes",
    data: {releaseId: 'inner-light'},
  },
];
