import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Cv } from './pages/cv/cv';
import { BlogListComponent } from './pages/blog/blog-list/blog-list';
import { BlogPostComponent } from './pages/blog/blog-post/blog-post';
import { Agents } from './pages/agents/agents';


export const routes: Routes = [
  {
    path: '',
    component: Home,
    data: { animation: 'Home' }
  },
  {
    path: 'cv',
    component: Cv,
    data: { animation: 'CV' }
  },
  {
    path: 'blog',
    component: BlogListComponent,
    data: { animation: 'Blog' }
  },
  {
    path: 'blog/:slug',
    component: BlogPostComponent,
    data: { animation: 'Post' }
  },
   {
    path: 'agentes',
    component: Agents,
    data: { animation: 'Agents' }
  }
];


