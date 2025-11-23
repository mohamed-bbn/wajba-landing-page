import { Component } from '@angular/core';
import { ContactComponent } from "../../components/contact/contact.component";
 
@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [ContactComponent],
  templateUrl: './faqs.component.html',
  styleUrls: ['./faqs.component.scss']  // 
})
export class FaqsComponent {}
