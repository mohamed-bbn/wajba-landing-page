import {Component,HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  isSticky: boolean = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const offset =
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;
    this.isSticky = offset > 0;
  }


  isSecondBoxActive = false;

  activateSecondBox() {
    this.isSecondBoxActive = true;
  }
  deactivateSecondBox(event: MouseEvent) {
      event.stopPropagation();
      this.isSecondBoxActive = false;
  }
    
  //////////////// End icon Menu responsive


  constructor(private router: Router) {}

  goToContact() {
    const currentUrl = this.router.url;

   // If we are already on a page with contact information
    if (currentUrl.startsWith('/features') || currentUrl.startsWith('/faqs')) {
      this.scrollToContact();
    } else {
     // If we are on any other page
      this.router.navigate(['/features']).then(() => {
        setTimeout(() => {
          this.scrollToContact();
        }, 200);
      });
    }
  }

  private scrollToContact() {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }


}
