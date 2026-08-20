import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastService, ToastEvent } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (current) {
      <div class="global-toast-container">
        <div class="toast toast-{{ current.type }}">
          <i class="bi {{
            current.type === 'success' ? 'bi-check-circle-fill' :
            current.type === 'error'   ? 'bi-exclamation-triangle-fill' :
                                         'bi-info-circle-fill'
          }}"></i>
          {{ current.message }}
        </div>
      </div>
    }
  `,
  styles: [`
    .global-toast-container {
      position: fixed;
      bottom: 32px;
      right: 32px;
      z-index: 99999;
      animation: toastIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(30px) scale(0.9); }
      to   { opacity: 1; transform: translateY(0)    scale(1);   }
    }
    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 24px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 600;
      box-shadow: 0 8px 30px rgba(0,0,0,0.2);
      min-width: 300px;
      max-width: 480px;
    }
    .toast i { font-size: 20px; flex-shrink: 0; }
    .toast-success {
      background: linear-gradient(135deg, #16a34a, #15803d);
      color: #fff;
      border-left: 5px solid #bbf7d0;
    }
    .toast-error {
      background: linear-gradient(135deg, #dc2626, #b91c1c);
      color: #fff;
      border-left: 5px solid #fecaca;
    }
    .toast-info {
      background: linear-gradient(135deg, #0d6efd, #0a58ca);
      color: #fff;
      border-left: 5px solid #bfdbfe;
    }
  `]
})
export class ToastComponent implements OnInit, OnDestroy {
  current: ToastEvent | null = null;
  private sub!: Subscription;
  private timer: any;

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.sub = this.toastService.toast$.subscribe(event => {
      clearTimeout(this.timer);
      this.current = event;
      if (event) {
        this.timer = setTimeout(() => {
          this.current = null;
        }, 4000);
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    clearTimeout(this.timer);
  }
}
