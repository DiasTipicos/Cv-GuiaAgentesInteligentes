import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { BLOG_POSTS, BlogPost } from '../blog.data';

@Component({
  standalone: true,
  selector: 'app-blog-post',
  templateUrl: './blog-post.html',
  styleUrls: ['./blog-post.css'],
  imports: [CommonModule, RouterModule]
})
export class BlogPostComponent {
  post?: BlogPost;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.post = BLOG_POSTS.find(p => p.slug === slug);
  }

  goBack(): void {
    this.router.navigate(['/blog']);
  }
}
