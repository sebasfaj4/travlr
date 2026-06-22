import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-listing',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
})
export class TripListing implements OnInit {
  trips: Trip[] = [];
  message: string = '';

  constructor(
    private tripDataService: TripDataService,
    public authService: AuthenticationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getTrips();
  }

  getTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (trips: Trip[]) => {
        this.trips = trips;
        this.message = '';
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = 'Error loading trips: ' + err.message;
        this.cdr.detectChanges();
      }
    });
  }

  deleteTrip(tripCode: string): void {
    if (!confirm('Are you sure you want to delete this trip?')) return;
    this.tripDataService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.trips = this.trips.filter(t => t.code !== tripCode);
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.message = 'Error deleting trip: ' + err.message;
        this.cdr.detectChanges();
      }
    });
  }
}
