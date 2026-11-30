import { Component, inject } from '@angular/core';
import { Projects } from '../projects/projects';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [Projects, TranslatePipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private translate = inject(TranslateService)
  currentLang: 'en' | 'es' = 'en';
  switchLanguage(lang: 'en' | 'es'): void {
    this.currentLang = lang;
    this.translate.use(lang);
  }

  readonly email = 'danieldiaz.g98@gmail.com';
  copied = false;
  private copyTimeoutId: ReturnType<typeof setTimeout> | null = null;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
      this.setCopiedState();
    } catch {
      this.fallbackCopyEmail();
    }
  }

  private fallbackCopyEmail(): void {
    const textarea = document.createElement('textarea');
    textarea.value = this.email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    this.setCopiedState();
  }

  private setCopiedState(): void {
    this.copied = true;

    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }

    this.copyTimeoutId = setTimeout(() => {
      this.copied = false;
    }, 2000);
  }
}
