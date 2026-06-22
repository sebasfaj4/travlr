import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css',
})
export class EditTrip implements OnInit {
  editForm!: FormGroup;
  submitted = false;
  message = '';
  tripCode: string = '';

  constructor(
    private fb: FormBuilder,
    private tripDataService: TripDataService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tripCode = localStorage.getItem('tripCode') || '';

    this.editForm = this.fb.group({
      _id: [''],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    if (this.tripCode) {
      this.tripDataService.getTrip(this.tripCode).subscribe({
        next: (trip: Trip) => {
          const startDate = trip.start ? new Date(trip.start).toISOString().split('T')[0] : '';
          this.editForm.patchValue({ ...trip, start: startDate });
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.message = 'Error loading trip: ' + err.message;
          this.cdr.detectChanges();
        }
      });
    } else {
      this.message = 'No trip selected. Please go back and choose a trip to edit.';
      this.cdr.detectChanges();
    }
  }

  get f() { return this.editForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    if (this.editForm.invalid) return;

    this.tripDataService.updateTrip(this.editForm.value).subscribe({
      next: () => {
        localStorage.removeItem('tripCode');
        this.router.navigate(['trips']);
      },
      error: (err) => {
        this.message = 'Error updating trip: ' + err.message;
        this.cdr.detectChanges();
      }
    });
  }
}
