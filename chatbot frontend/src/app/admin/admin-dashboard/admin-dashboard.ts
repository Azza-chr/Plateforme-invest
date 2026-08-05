import { Component, OnInit, ElementRef, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';
import { AdminStatsService } from '../admin-stats.service';
import { ChatbotStats, ChatbotLogEntry, NewResponsePayload } from '../admin.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit, AfterViewInit {
  stats: ChatbotStats | null = null;
  isLoading = true;
  errorMessage = '';

  // Messages non traités
  messagesNonTraites: ChatbotLogEntry[] = [];
  isLoadingMessages = true;

  // Formulaire de réponse : on garde l'id du message actuellement en cours d'édition
  editingLogId: number | null = null;
  formData: NewResponsePayload = this.emptyFormData();
  isSubmitting = false;
  submitError = '';

  @ViewChild('languageChart') languageChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('roleChart') roleChartRef!: ElementRef<HTMLCanvasElement>;

  private languageChartInstance: Chart | null = null;
  private roleChartInstance: Chart | null = null;

  constructor(
    private adminStatsService: AdminStatsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadMessagesNonTraites();
  }

  ngAfterViewInit(): void {}

  private loadStats(): void {
    this.adminStatsService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.isLoading = false;
        this.cdr.detectChanges();
        setTimeout(() => this.renderCharts(), 0);
      },
      error: (err) => {
        this.errorMessage = 'Impossible de charger les statistiques.';
        this.isLoading = false;
        this.cdr.detectChanges();
        console.error('Admin stats error:', err);
      }
    });
  }

  private loadMessagesNonTraites(): void {
    this.isLoadingMessages = true;
    this.adminStatsService.getMessagesNonTraites().subscribe({
      next: (data) => {
        this.messagesNonTraites = data;
        this.isLoadingMessages = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isLoadingMessages = false;
        this.cdr.detectChanges();
        console.error('Erreur chargement messages non traités:', err);
      }
    });
  }

  private emptyFormData(): NewResponsePayload {
    return {
      logId: 0,
      category: '',
      keywords: [],
      responseFr: '',
      responseEn: '',
      responseAr: '',
      roleSpecific: '',
      requiresExpert: false
    };
  }

  // Ouvre le formulaire pour un message donné
  startResponding(log: ChatbotLogEntry): void {
    this.editingLogId = log.id;
    this.formData = this.emptyFormData();
    this.formData.logId = log.id;
    this.formData.roleSpecific = log.roleUsed;
    this.submitError = '';
  }

  cancelResponding(): void {
    this.editingLogId = null;
    this.formData = this.emptyFormData();
    this.submitError = '';
  }

  // Convertit le champ texte des mots-clés (séparés par des virgules) en tableau
  onKeywordsInput(value: string): void {
    this.formData.keywords = value
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);
  }

  submitResponse(): void {
    if (!this.formData.responseFr.trim()) {
      this.submitError = 'La réponse en français est obligatoire.';
      this.cdr.detectChanges();
      return;
    }

    this.isSubmitting = true;
    this.submitError = '';

    this.adminStatsService.ajouterReponse(this.formData).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.editingLogId = null;
        this.formData = this.emptyFormData();
        // On recharge la liste pour retirer le message désormais traité
        this.loadMessagesNonTraites();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.isSubmitting = false;
        this.submitError = "Erreur lors de l'enregistrement de la réponse.";
        this.cdr.detectChanges();
        console.error('Erreur soumission réponse:', err);
      }
    });
  }

  private renderCharts(): void {
    if (!this.stats) return;

    if (this.languageChartRef) {
      this.languageChartInstance?.destroy();
      this.languageChartInstance = new Chart(this.languageChartRef.nativeElement, {
        type: 'pie',
        data: {
          labels: Object.keys(this.stats.messagesByLanguage),
          datasets: [{
            data: Object.values(this.stats.messagesByLanguage),
            backgroundColor: ['#D4A017', '#0F6466', '#A83246', '#12303F']
          }]
        },
        options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
      });
    }

    if (this.roleChartRef) {
      this.roleChartInstance?.destroy();
      this.roleChartInstance = new Chart(this.roleChartRef.nativeElement, {
        type: 'bar',
        data: {
          labels: Object.keys(this.stats.messagesByRole),
          datasets: [{
            label: 'Messages par rôle',
            data: Object.values(this.stats.messagesByRole),
            backgroundColor: '#0F6466'
          }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
      });
    }
  }
}