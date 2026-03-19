import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { BLOG_POSTS, BlogPost } from '../blog.data';

@Component({
  standalone: true,
  selector: 'app-blog-list',
  templateUrl: './blog-list.html',
  styleUrls: ['./blog-list.css'],
  imports: [CommonModule, RouterModule]
})
export class BlogListComponent {
  posts: BlogPost[] = BLOG_POSTS;

  constructor(private router: Router) {}

  openPost(slug: string): void {
    this.router.navigate(['/blog', slug]);
  }
}
