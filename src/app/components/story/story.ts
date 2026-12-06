import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Skills } from '../skills/skills';

@Component({
  selector: 'app-story',
  imports: [RouterLink, TranslatePipe, Skills],
  templateUrl: './story.html',
  styleUrl: './story.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Story {
  protected readonly rows = [
    { key: 'structure', project: 'join' },
    { key: 'debugging', project: 'videoflix' },
    { key: 'customers', project: 'snipatlas' },
  ] as const;
}
