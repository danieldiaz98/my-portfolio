import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BentoCard } from '../../shared/components/bento-card/bento-card';

@Component({
  imports: [TranslatePipe, BentoCard],
  selector: 'app-projects',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly portfolio = inject(PortfolioDataService);

  protected readonly projects = this.portfolio.projects;
}
