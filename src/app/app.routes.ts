 import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'features', pathMatch: 'full' }, 
  { path: 'features', loadComponent: () => import('./pages/features/features.component').then(c => c.FeaturesComponent) },
  { path: 'pricing', loadComponent: () => import('./pages/pricing/pricing.component').then(c => c.PricingComponent) },
   { path: 'faqs', loadComponent: () => import('./pages/faqs/faqs.component').then(c => c.FaqsComponent)},
  {
    path: 'blog',
    children: [
      { path: '', loadComponent: () => import('./pages/blog/blog-list/blog-list.component').then(c => c.BlogListComponent) },
      { path: ':id', loadComponent: () => import('./pages/blog/blog-details/blog-details.component').then(c => c.BlogDetailsComponent) },
    ]
  },
  { path: '**', redirectTo: 'features' } //  404
];
