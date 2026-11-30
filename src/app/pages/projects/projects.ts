import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Project } from '../../models/project.model';

@Component({
  imports: [TranslatePipe],
  standalone: true,
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projects: Project[] = [
    {
      title: 'Portfolio Website',
      description: 'PROJECTS.ITEMS.PORTFOLIO.DESCRIPTION',
      technologies: ['Angular', 'TypeScript', 'Tailwind CSS'],
      githubUrl: 'https://github.com/danieldiaz98/my-portfolio'
    },
    {
      title: 'EcoFire API',
      description: 'PROJECTS.ITEMS.ECOFIRE.DESCRIPTION',
      technologies: ['Python', 'FastAPI', 'Pydantic', 'Pytest'],
      githubUrl: 'https://github.com/danieldiaz98/EcoFireApi'
    },
    {
      title: 'Waver',
      description: 'PROJECTS.ITEMS.WAVER.DESCRIPTION',
      technologies: ['React', 'Vite', 'Capacitor', 'Supabase', 'Google Maps API', 'Stormglass API'],
      githubUrl: 'https://github.com/danieldiaz98/Waver'
    },
    {
      title: 'DeliYou',
      description: 'PROJECTS.ITEMS.DELIYOU.DESCRIPTION',
      technologies: ['Kotlin', 'Android', 'Firebase Auth', 'Firestore', 'SQLite', 'Picasso'],
      githubUrl: 'https://github.com/danieldiaz98/DeliYou'
    }
  ];
}