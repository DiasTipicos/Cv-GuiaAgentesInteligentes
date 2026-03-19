import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { BlogListComponent } from './blog-list/blog-list';
import { BlogPostComponent } from './blog-post/blog-post';

const routes: Routes = [
    {
    path: '',
    component: BlogListComponent,
    data: { animation: 'BlogList' }
  },
  {
    path: ':slug',
    component: BlogPostComponent,
    data: { animation: 'BlogPost' }
  }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class BlogRoutingModule { }
