import { Component } from '@angular/core';
import { SliderComponent } from "./slider/slider.component";
import { OrderingWaysComponent } from "./ordering-ways/ordering-ways.component";
import { IdentityComponent } from "./identity/identity.component";
import { CustomerComponent } from "./customer/customer.component";
import { ContactComponent } from '../../components/contact/contact.component';


@Component({
  selector: 'app-features',
  standalone: true,
  imports: [SliderComponent, OrderingWaysComponent, IdentityComponent, CustomerComponent,ContactComponent],
  templateUrl: './features.component.html',
  styleUrl: './features.component.scss'
})
export class FeaturesComponent {

}
