import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideAppWindow, lucideServer, lucideWrench } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { TECHNOLOGY_ICONS } from '../../constants/technologies.constants';

@Component({
  selector: 'app-skills',
  imports: [NgIcon, NgOptimizedImage, TranslatePipe],
  providers: [provideIcons({ lucideAppWindow, lucideServer, lucideWrench })],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Skills {
  protected readonly icons = TECHNOLOGY_ICONS;
  protected readonly groups = [
    {
      key: 'frontend',
      icon: 'lucideAppWindow',
      tools: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      key: 'backend',
      icon: 'lucideServer',
      tools: ['Python', 'Django', 'Django REST', 'PostgreSQL', 'Supabase', 'Redis'],
    },
    {
      key: 'tools',
      icon: 'lucideWrench',
      tools: ['Git', 'Scrum', 'Docker', 'Linux', 'Figma'],
    },
  ] as const;
}
