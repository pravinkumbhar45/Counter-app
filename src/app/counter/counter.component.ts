import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterService } from '../services/counter.service';
import { Observable } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';

@Component({
selector: 'app-counter',
standalone: true,
imports: [CommonModule, MatButtonModule],
templateUrl: './counter.component.html',
styleUrls: ['./counter.component.css']
})
export class CounterComponent {

count$: Observable<number>;

constructor(public counterService: CounterService) {
    this.count$ = this.counterService.count$;
  }

  increment() {
    this.counterService.increment();
  }

  decrement() {
    this.counterService.decrement();
  }

  undo() {
    this.counterService.undo();
  }

  reset() {
    this.counterService.reset();
  }

  canUndo(): boolean {
    return this.counterService.canUndo();
  }
}
