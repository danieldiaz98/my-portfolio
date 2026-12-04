import { Component, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ClipboardService } from '../../core/services/clipboard.service';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { BentoCard } from '../../shared/components/bento-card/bento-card';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { StatusBadge } from '../../shared/components/status-badge/status-badge';
import { Projects } from '../projects/projects';

@Component({
  imports: [RouterLink, TranslatePipe, BentoCard, SectionHeading, StatusBadge, Projects],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnDestroy {
  private readonly portfolio = inject(PortfolioDataService);
  private readonly clipboard = inject(ClipboardService);

  protected readonly email = this.portfolio.email;
  protected readonly cvPath = this.portfolio.cvPath;
  protected readonly experience = this.portfolio.experience;
  protected readonly skillGroups = this.portfolio.skills.filter((group) => group.lines);
  protected readonly skillCategories = this.portfolio.skills.filter((group) => group.chips);

  protected readonly copied = signal(false);

  private copyTimeoutId: ReturnType<typeof setTimeout> | null = null;

  async copyEmail(): Promise<void> {
    const copied = await this.clipboard.copy(this.email);

    if (copied) {
      this.setCopiedState();
    }
  }

  ngOnDestroy(): void {
    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }
  }

  private setCopiedState(): void {
    this.copied.set(true);

    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }

    this.copyTimeoutId = setTimeout(() => {
      this.copied.set(false);
    }, 2000);
  }
}
