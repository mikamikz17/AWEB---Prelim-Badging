import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Partners } from './pages/partners/partners';
import { About } from './pages/about/about';
import { JoinUs } from './pages/join-us/join-us';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'partners', component: Partners },
  { path: 'about', component: About },
  { path: 'join-us', component: JoinUs }
];
