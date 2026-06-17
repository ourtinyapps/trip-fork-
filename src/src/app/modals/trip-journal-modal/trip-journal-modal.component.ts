import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { TranslocoDirective } from '@jsverse/transloco';
import { take } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { JournalEntry, Trip } from '../../types/trip';
import { LinkifyPipe } from '../../shared/pipes/linkify.pipe';

/**
 * Remember stage: a per-trip journal / keepsake. Lists memory entries
 * (optional photo, date, title, text) and supports add / edit / delete.
 * Works on archived trips, since memories are written after travelling.
 */
@Component({
  selector: 'app-trip-journal-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SkeletonModule,
    TranslocoDirective,
    LinkifyPipe,
  ],
  templateUrl: './trip-journal-modal.component.html',
  styleUrl: './trip-journal-modal.component.scss',
})
export class TripJournalModalComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);
  private config = inject(DynamicDialogConfig);

  trip: Trip = this.config.data;

  entries = signal<JournalEntry[]>([]);
  loading = signal<boolean>(true);
  editingId = signal<number | null>(null);
  saving = signal<boolean>(false);
  pendingDeleteId = signal<number | null>(null);
  formOpen = signal<boolean>(false);

  // Newly selected image as a data URL, or null when unchanged.
  newImage = signal<string | null>(null);
  // Preview shown in the form (existing image URL or freshly selected data URL).
  previewImage = signal<string | null>(null);

  form = this.fb.group({
    title: [''],
    dt: [''],
    text: ['', Validators.required],
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.apiService
      .getTripJournal(this.trip.id)
      .pipe(take(1))
      .subscribe({
        next: (entries) => {
          this.entries.set(entries);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  openNew() {
    this.editingId.set(null);
    this.newImage.set(null);
    this.previewImage.set(null);
    this.form.reset({ title: '', dt: '', text: '' });
    this.formOpen.set(true);
  }

  edit(entry: JournalEntry) {
    this.editingId.set(entry.id);
    this.newImage.set(null);
    this.previewImage.set(entry.image ?? null);
    this.form.reset({
      title: entry.title ?? '',
      dt: entry.dt ?? '',
      text: entry.text ?? '',
    });
    this.formOpen.set(true);
  }

  cancelEdit() {
    this.formOpen.set(false);
    this.editingId.set(null);
    this.newImage.set(null);
    this.previewImage.set(null);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        this.newImage.set(result);
        this.previewImage.set(result);
      };
      reader.readAsDataURL(input.files[0]);
    }
  }

  clearImage() {
    this.newImage.set(null);
    this.previewImage.set(null);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const payload: Partial<JournalEntry> = {
      title: value.title?.trim() || null,
      text: value.text?.trim() || null,
      dt: value.dt || null,
    };
    const image = this.newImage();
    if (image) payload.image = image;

    this.saving.set(true);
    const id = this.editingId();
    const request$ = id
      ? this.apiService.putTripJournalEntry(this.trip.id, id, payload)
      : this.apiService.postTripJournalEntry(this.trip.id, payload);

    request$.pipe(take(1)).subscribe({
      next: () => {
        this.saving.set(false);
        this.cancelEdit();
        this.load();
      },
      error: () => this.saving.set(false),
    });
  }

  confirmDelete(entry: JournalEntry) {
    this.pendingDeleteId.set(entry.id);
  }

  cancelDelete() {
    this.pendingDeleteId.set(null);
  }

  remove(entry: JournalEntry) {
    this.apiService
      .deleteTripJournalEntry(this.trip.id, entry.id)
      .pipe(take(1))
      .subscribe({
        next: () => {
          this.pendingDeleteId.set(null);
          if (this.editingId() === entry.id) this.cancelEdit();
          this.load();
        },
      });
  }
}
