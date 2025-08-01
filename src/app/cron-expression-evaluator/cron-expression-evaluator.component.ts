import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cron-expression-evaluator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cron-expression-evaluator.component.html',
  styleUrls: ['./cron-expression-evaluator.component.css'],
})
export class CronExpressionEvaluatorComponent {
  cronExpression: string = '';
  cronFields = {
    seconds: '*',
    minutes: '*',
    hours: '*',
    days: '*',
    month: '*',
    dayOfWeek: '*',
  };
  activeFields = {
    seconds: false,
    minutes: false,
    hours: false,
    days: false,
    month: false,
    dayOfWeek: false,
  };

  onCronChange(value: string | Event) {
    // Handle both string and Event types
    const expressionValue =
      typeof value === 'string'
        ? value
        : (value.target as HTMLInputElement).value;
    this.cronExpression = expressionValue;
    this.parseCronExpression(expressionValue);
  }

  private parseCronExpression(expression: string) {
    // Reset all fields to default
    this.resetFields();

    if (!expression || expression.trim() === '') {
      return;
    }

    // Trim extra spaces and split by whitespace
    const trimmedExpression = expression.trim();
    const parts = trimmedExpression
      .split(/\s+/)
      .filter((part) => part.length > 0);

    // Must have exactly 6 parts for a valid cron expression
    if (parts.length !== 6) {
      this.resetFields();
      return;
    }

    // Parse each field
    const fieldNames: (keyof typeof this.cronFields)[] = [
      'seconds',
      'minutes',
      'hours',
      'days',
      'month',
      'dayOfWeek',
    ];

    for (let i = 0; i < 6; i++) {
      const fieldName = fieldNames[i];
      const value = parts[i];

      this.cronFields[fieldName] = value;
      // Field is active if it's not * and not empty
      this.activeFields[fieldName] =
        value !== '*' && value !== '?' && value.trim() !== '';
    }
  }

  private resetFields() {
    // Reset all fields to default '*'
    this.cronFields = {
      seconds: '*',
      minutes: '*',
      hours: '*',
      days: '*',
      month: '*',
      dayOfWeek: '*',
    };

    // Reset all active states
    this.activeFields = {
      seconds: false,
      minutes: false,
      hours: false,
      days: false,
      month: false,
      dayOfWeek: false,
    };
  }

  /*

Create Cron Expression Parsing function that has the following functionalities.

1. Renders cron expression input field

2. Parses and displays individual cron fields accurately

Example:
Input: '0 15 12 1 JAN MON'
Output:
Seconds: 0 (active)
Minutes: 15 (active)
Hours: 12 (active)
Days: 1 (active)
Month: JAN (active)
Day of Week: MON (active)

3. Handles default values appropriately when * is used

Example:
Input: '* * * * * *'
Output:
Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

4. Resets all fields gracefully when an invalid cron expression is detected (e.g., incorrect number of parts)

Example:
Input: '0 15 12 1 JAN'
Output:
Seconds: *
Minutes: *
Hours: *
Days: *
Month: *
Day of Week: *

5. Trims extra spaces and still parses the expression correctly

Example:
Input: '    0    15   12    1    JAN    MON   '
Output:
Seconds: 0 (active)
Minutes: 15 (active)
Hours: 12 (active)
Days: 1 (active)
Month: JAN (active)
Day of Week: MON (active)

NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.

*/
}
