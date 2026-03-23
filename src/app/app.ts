import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import flatpickr from 'flatpickr';
import { Hungarian } from 'flatpickr/dist/l10n/hu.js';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular_flatpickr');

  builder = inject(FormBuilder)

  rentalForm = this.builder.group({
    dateRante : ['', Validators.required]
  });

  ngAfterViewInit() {
    flatpickr('#flatpickr', {
      mode: 'range',
      locale: Hungarian
    });
  }

  onSubmit() {

    if(this.rentalForm.invalid) {
      console.log('invalid');
      return;
    }

    const range = this.rentalForm.value.dateRante as string;
    const [startDate, endDate] = range.split(' - ');

    console.log(startDate)
    console.log(endDate)
  }
}
