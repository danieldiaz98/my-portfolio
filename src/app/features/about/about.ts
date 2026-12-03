import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BentoCard } from '../../shared/components/bento-card/bento-card';

@Component({
  selector: 'app-about',
  imports: [TranslatePipe, BentoCard],
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  private readonly portfolio = inject(PortfolioDataService);

  protected readonly interests = this.portfolio.interests;
  protected readonly currently = this.portfolio.currently;
  protected readonly contactLinks = this.portfolio.contactLinks;
}
