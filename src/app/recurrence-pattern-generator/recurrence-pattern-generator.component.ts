import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recurrence-pattern-generator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recurrence-pattern-generator.component.html',
  styleUrls: ['./recurrence-pattern-generator.component.css'],
})
export class RecurrencePatternGeneratorComponent {
  // Add this line to expose Object to the template
  Object = Object;

  weekdays = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];

  pattern: string = 'daily';
  time: string = '12:00';
  date: string = '1';
  selectedDays: { [key: string]: boolean } = {
    monday: false,
    tuesday: false,
    wednesday: false,
    thursday: false,
    friday: false,
    saturday: false,
    sunday: false,
  };
  description: string = '';

  ngOnInit() {
    this.generateDescription();
  }

  /*

Create Recurrence Pattern Description Module that has the following functionalities
Complete the following functionalities.

1 .Renders recurrence pattern select field

2 .Shows daily pattern description with the selected time

Example:
Input:
Pattern: Daily
Time: 10:30 AM
Output: Runs every day at 10:30.

3. Displays weekly pattern description with selected days and time

Example:
Input:
Pattern: Weekly
Days Selected: Monday, Friday
Time: 08:30 AM
Output: Runs every week on Monday, Friday at 08:30.

4. Falls back to a generic weekly description when no days are selected

Example:
Input:
Pattern: Weekly
Days Selected: 'None'
Time: 06:30 PM
Output: Runs every week at 18:30.

5. Shows monthly pattern description with selected date and time

Example:
Input:
Pattern: Monthly
Date Selected: 15
Time: 09:00 AM
Output: Runs every month on the 15th day at 09:00.

6. Handles ordinal suffixes correctly (e.g., 1st, 2nd, 3rd, 11th, etc.)

NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.

*/

  onPatternChange(value: string) {
    this.pattern = value;
    // Reset selections when pattern changes
    if (value === 'weekly') {
      // Reset selected days
      Object.keys(this.selectedDays).forEach((day) => {
        this.selectedDays[day] = false;
      });
    }
    this.generateDescription();
  }

  onTimeChange(value: string) {
    this.time = value;
    this.generateDescription();
  }

  toggleDay(day: string) {
    this.selectedDays[day] = !this.selectedDays[day];
    this.generateDescription();
  }

  onDateChange(value: string) {
    this.date = value;
    this.generateDescription();
  }

  generateDescription() {
    switch (this.pattern) {
      case 'daily':
        this.generateDailyDescription();
        break;
      case 'weekly':
        this.generateWeeklyDescription();
        break;
      case 'monthly':
        this.generateMonthlyDescription();
        break;
      default:
        this.description = '';
    }
  }

  private generateDailyDescription() {
    if (this.time) {
      const formattedTime = this.formatTime(this.time);
      this.description = `Runs every day at ${formattedTime}.`;
    } else {
      this.description = 'Runs every day.';
    }
  }

  private generateWeeklyDescription() {
    const selectedDayNames = this.getSelectedDays();

    if (selectedDayNames.length === 0) {
      // No days selected - fall back to generic description
      const formattedTime = this.formatTime(this.time);
      this.description = `Runs every week at ${formattedTime}.`;
    } else {
      const formattedTime = this.formatTime(this.time);
      const daysString = this.formatDaysList(selectedDayNames);
      this.description = `Runs every week on ${daysString} at ${formattedTime}.`;
    }
  }

  private generateMonthlyDescription() {
    if (this.date && this.time) {
      const formattedTime = this.formatTime(this.time);
      const dayWithSuffix = this.ordinalSuffix(this.date);
      this.description = `Runs every month on the ${dayWithSuffix} at ${formattedTime}.`;
    } else {
      this.description = 'Runs every month.';
    }
  }

  private getSelectedDays(): string[] {
    return Object.keys(this.selectedDays)
      .filter((day) => this.selectedDays[day])
      .map((day) => this.capitalize(day));
  }

  private formatDaysList(days: string[]): string {
    if (days.length === 1) {
      return days[0];
    } else if (days.length === 2) {
      return `${days[0]} and ${days[1]}`;
    } else {
      return `${days.slice(0, -1).join(', ')} and ${days[days.length - 1]}`;
    }
  }

  private formatTime(time: string): string {
    if (!time) return '';

    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const minute = parseInt(minutes, 10);

    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    const displayMinute = minute.toString().padStart(2, '0');

    return `${displayHour}:${displayMinute} ${period}`;
  }

  capitalize(day: string): string {
    return day.charAt(0).toUpperCase() + day.slice(1);
  }

  ordinalSuffix(day: string): string {
    const num = parseInt(day, 10);
    if (num >= 11 && num <= 13) {
      return num + 'th';
    }
    switch (num % 10) {
      case 1:
        return num + 'st';
      case 2:
        return num + 'nd';
      case 3:
        return num + 'rd';
      default:
        return num + 'th';
    }
  }

  getDaysKeys() {
    return Object.keys(this.selectedDays);
  }
}
