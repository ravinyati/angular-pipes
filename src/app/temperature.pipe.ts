import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temperature',
  standalone: true,
})
export class TemperaturePipe implements PipeTransform {
  transform(value: number, unit: 'C' | 'F' = 'C'): string {
    if (unit === 'C') {
      return `${value.toFixed(2)} °C`;
    } else {
      const fahrenheit = (value * 9) / 5 + 32;
      return `${fahrenheit.toFixed(2)} °F`;
    }
  }
}
