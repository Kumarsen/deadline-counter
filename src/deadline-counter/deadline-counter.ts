import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { HttpClientService } from './http-client-service';

@Component({
  selector: 'app-deadline-counter',
  templateUrl: './deadline-counter.html',
  styleUrl: './deadline-counter.scss',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeadlineCounter {
  countDownTime: number = 0;
  secondsLeft: number = 0;
  constructor(private httpClientService: HttpClientService, private cdr: ChangeDetectorRef) {
  }
  ngOnInit() {
    this.httpClientService.getDeadline().subscribe((response) => {
      this.secondsLeft = response.secondsLeft;
      this.countDownTime = Math.floor((this.secondsLeft - Date.now()) / 1000);
    })
    let intervalId = 
    setInterval(() => {
      this.countDownTime = Math.max(0, this.countDownTime - 1);
      this.cdr.markForCheck();
      if(this.countDownTime === 0) {
        clearInterval(intervalId);
      }
    }, 1000);
  }
}
