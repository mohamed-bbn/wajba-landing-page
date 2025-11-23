import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  constructor() { }

  blogs = [
    {
      id: 1,
      image: '../assets/images/blog1.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
     {
      id: 2,
      image: '../assets/images/blog2.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
       {
      id: 3,
      image: '../assets/images/blog3.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
       {
      id: 4,
      image: '../assets/images/blog4.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
       {
      id: 5,
      image: '../assets/images/blog5.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
     {
      id: 6,
      image: '../assets/images/blog6.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
     {
      id: 7,
      image: '../assets/images/blog6.jpg',
      title: 'Various Ordering Methods',
      content: 'Design an app that reflects your brand’s Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  Design an app that reflects your brand’s identity with personalized touches through an intuitive control panel  identity with personalized touches through an intuitive control panel',
      date:'March 20, 2025',
    },
    
  ];

   getAllBlogs() {
    return this.blogs;
  }

   getBlogById(id: number) {
    return this.blogs.find(b => b.id === id);
  }
}
