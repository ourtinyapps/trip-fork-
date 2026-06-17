import { Component, Input, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonModule } from 'primeng/button';

/**
 * Reusable placeholder for travel-lifecycle stages that are part of the
 * navigation shell but whose feature is not built yet. Stage copy is read
 * from i18n under `lifecycle.<stage>.*`.
 *
 * Works both as a routed component (reads `data.stage` from the route) and
 * embedded inline in another view (via the `stage` input + `compact`).
 */
@Component({
  selector: 'app-stage-placeholder',
  standalone: true,
  imports: [TranslocoModule, ButtonModule],
  templateUrl: './stage-placeholder.component.html',
  styleUrl: './stage-placeholder.component.scss',
})
export class StagePlaceholderComponent {
  private route = inject(ActivatedRoute);

  @Input() stage?: string;
  @Input() compact = false;

  constructor() {
    // When opened in a dialog (DialogService), config carries stage/compact.
    const cfg = inject(DynamicDialogConfig, { optional: true });
    if (cfg?.data) {
      if (cfg.data.stage) this.stage = cfg.data.stage;
      if (cfg.data.compact !== undefined) this.compact = cfg.data.compact;
    }
  }

  private static readonly ICONS: Record<string, string> = {
    dream: 'pi-cloud',
    explore: 'pi-compass',
    decide: 'pi-check-square',
    book: 'pi-ticket',
    prepare: 'pi-briefcase',
    plan: 'pi-calendar',
    travel: 'pi-map',
    log: 'pi-camera',
    remember: 'pi-book',
    reflect: 'pi-replay',
  };

  get stageKey(): string {
    return this.stage ?? this.route.snapshot.data['stage'] ?? 'dream';
  }

  get icon(): string {
    return StagePlaceholderComponent.ICONS[this.stageKey] ?? 'pi-flag';
  }

  asArray(value: unknown): string[] {
    return Array.isArray(value) ? (value as string[]) : [];
  }
}
