import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BlogService } from '../../../services/blog.service';


@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [RouterModule, CommonModule], 
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.scss'
})
export class BlogListComponent {
  blogs: any[] = [];
  currentPage = 1;
  itemsPerPage = 6; 

  constructor(private blogService: BlogService) {
    this.blogs = this.blogService.getAllBlogs();
  }
 
   get paginatedBlogs() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.blogs.slice(start, start + this.itemsPerPage);
  }

   changePage(page: number) {
    this.currentPage = page;
  }

   get totalPages() {
    return Math.ceil(this.blogs.length / this.itemsPerPage);
  }


}
