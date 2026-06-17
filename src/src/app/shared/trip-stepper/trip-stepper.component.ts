import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { Trip } from '../../types/trip';

/**
 * Per-trip lifecycle stepper. Shows the stages a trip moves through
 * (Decide -> Reflect) and emits the selected stage so the host can open
 * the matching feature (or a placeholder for not-yet-built stages).
 */
@Component({
  selector: 'app-trip-stepper',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslocoModule],
  templateUrl: './trip-stepper.component.html',
  styleUrl: './trip-stepper.component.scss',
})
export class TripStepperComponent {
  @Input() trip: Trip | null = null;
  @Output() stageSelected = new EventEmitter<string>();

  readonly stages: { key: string; icon: string }[] = [
    { key: 'decide', icon: 'pi-check-square' },
    { key: 'book', icon: 'pi-ticket' },
    { key: 'prepare', icon: 'pi-briefcase' },
    { key: 'plan', icon: 'pi-calendar' },
    { key: 'travel', icon: 'pi-map' },
    { key: 'log', icon: 'pi-camera' },
    { key: 'remember', icon: 'pi-book' },
    { key: 'reflect', icon: 'pi-replay' },
  ];

  get activeStage(): string {
    return this.trip?.archived ? 'remember' : 'plan';
  }

  select(stage: string) {
    this.stageSelected.emit(stage);
  }
}
