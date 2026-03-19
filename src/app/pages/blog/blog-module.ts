import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BlogRoutingModule } from './blog-routing-module';
import { BlogListComponent } from './blog-list/blog-list';
import { BlogPostComponent } from './blog-post/blog-post';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    BlogRoutingModule,
    BlogListComponent,
    BlogPostComponent
  ]
})
export class BlogModule { }
