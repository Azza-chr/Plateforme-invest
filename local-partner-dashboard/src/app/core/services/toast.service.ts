import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ToastEvent {
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toast$ = new Subject<ToastEvent | null>();
  readonly toast$ = this._toast$.asObservable();

  show(message: string, type: 'success' | 'error' | 'info' = 'success'): void {
    this._toast$.next({ message, type });
  }

  hide(): void {
    this._toast$.next(null);
  }
}
