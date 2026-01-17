import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
providedIn: 'root'
})
export class CounterService {

private countSubject = new BehaviorSubject<number>(0);
count$ = this.countSubject.asObservable();

private history: number[] = [];

increment() {
    this.saveHistory();
    this.countSubject.next(this.countSubject.value + 1);
  }

  decrement() {
    this.saveHistory();
    this.countSubject.next(this.countSubject.value - 1);
  }

  undo() {
    if (this.history.length > 0) {
      this.countSubject.next(this.history.pop()!);
    }
  }

  reset() {
    this.saveHistory();
    this.countSubject.next(0);
  }

  canUndo(): boolean {
    return this.history.length > 0;
  }

  private saveHistory() {
    this.history.push(this.countSubject.value);
  }
}
