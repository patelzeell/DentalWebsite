import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', redirectTo: 'home', pathMatch: 'full' },
	{
		path: 'home',
		loadComponent: () =>
			import('./features/home/home.component').then(m => m.HomeComponent)
	},
	{
		path: 'about',
		loadComponent: () =>
			import('./features/about/about.component').then(m => m.AboutComponent)
	},
	{
		path: 'services',
		loadComponent: () =>
			import('./features/services/services.component').then(m => m.ServicesComponent)
	},
	{
		path: 'services/:id',
		loadComponent: () =>
			import('./features/services/service-detail/service-detail.component').then(m => m.ServiceDetailComponent)
	},
	{
		path: 'doctors',
		loadComponent: () =>
			import('./features/doctors/doctors.component').then(m => m.DoctorsComponent)
	},
	{
		path: 'doctors/:id',
		loadComponent: () =>
			import('./features/doctors/doctor-detail/doctor-detail.component').then(m => m.DoctorDetailComponent)
	},
	{
		path: 'gallery',
		loadComponent: () =>
			import('./features/gallery/gallery.component').then(m => m.GalleryComponent)
	},
	{
		path: 'blog',
		loadComponent: () =>
			import('./features/blog/blog.component').then(m => m.BlogComponent)
	},
	{
		path: 'blog/:slug',
		loadComponent: () =>
			import('./features/blog/blog-detail/blog-detail.component').then(m => m.BlogDetailComponent)
	},
	{
		path: 'contact',
		loadComponent: () =>
			import('./features/contact/contact.component').then(m => m.ContactComponent)
	},
	{
		path: 'appointment',
		loadComponent: () =>
			import('./features/appointment/appointment.component').then(m => m.AppointmentComponent)
	},
	{
		path: '**',
		loadComponent: () =>
			import('./features/not-found/not-found.component').then(m => m.NotFoundComponent)
	}
];
