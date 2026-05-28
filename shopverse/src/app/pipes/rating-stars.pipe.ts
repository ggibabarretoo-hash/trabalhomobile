import { Pipe, PipeTransform } from '@angular/core';

interface RatingObj {
  rate: number;
  count: number;
}

@Pipe({
  name: 'ratingStars',
  standalone: true,
})
export class RatingStarsPipe implements PipeTransform {
  transform(rating: number | RatingObj | undefined | null): string {
    if (rating === undefined || rating === null) {
      return '☆☆☆☆☆ 0.0';
    }

    let rate = 0;
    let count = 0;

    if (typeof rating === 'number') {
      rate = rating;
    } else {
      rate = rating.rate ?? 0;
      count = rating.count ?? 0;
    }

    // Ensure within 0 to 5
    rate = Math.max(0, Math.min(5, rate));
    
    // Round to the nearest whole star
    const roundedRate = Math.round(rate);
    
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= roundedRate) {
        stars += '⭐';
      } else {
        stars += '☆'; // Empty star
      }
    }

    const countText = count > 0 ? ` (${count} avaliações)` : '';
    return `${stars} ${rate.toFixed(1)}${countText}`;
  }
}
