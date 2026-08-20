import { Component, Input, ElementRef, ViewChild, OnChanges, SimpleChanges, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-graphique-visibilite',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="position: relative; width: 100%; height: 300px;">
      <canvas #chartCanvas></canvas>
    </div>
  `
})
export class GraphiqueVisibiliteComponent implements OnChanges, AfterViewInit, OnDestroy {
  @Input() data: { date: string; vues: number }[] = [];
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart | null = null;

  ngAfterViewInit(): void {
    this.initChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.chartCanvas) {
      this.initChart();
    }
  }

  private initChart(): void {
    if (!this.chartCanvas) return;
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    const labels = this.data.map(d => d.date.slice(5)); // Ex: "06-23"
    const values = this.data.map(d => d.vues);

    // Dégradé bleu premium sous la courbe
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(13, 110, 253, 0.25)');
    gradient.addColorStop(1, 'rgba(13, 110, 253, 0.01)');

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Vues',
          data: values,
          borderColor: '#0d6efd',
          borderWidth: 2.5,
          backgroundColor: gradient,
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#0d6efd',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 1.5,
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#0f172a',
            titleFont: { family: 'Inter, sans-serif', size: 12, weight: 'bold' },
            bodyFont: { family: 'Inter, sans-serif', size: 12 },
            padding: 10,
            cornerRadius: 8,
            displayColors: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: { family: 'Inter, sans-serif', size: 10 },
              color: '#94a3b8',
              maxTicksLimit: 8
            }
          },
          y: {
            grid: {
              color: '#f1f5f9'
            },
            ticks: {
              font: { family: 'Inter, sans-serif', size: 11 },
              color: '#94a3b8',
              precision: 0
            }
          }
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
