import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProfilService } from '../../core/services/profil.service';
import { Profil } from '../../core/models/stats.model';
import { ToastService } from '../../core/services/toast.service';

function urlValidator(control: AbstractControl) {
  if (!control.value) return null;
  try {
    const url = new URL(control.value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? null : { invalidUrl: true };
  } catch {
    return { invalidUrl: true };
  }
}

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css'],
})
export class ProfilComponent implements OnInit {
  profil: Profil = {
    id: 1,
    nomEntreprise: '',
    email: '',
    telephone: '',
    adresse: '',
    ville: '',
    secteurActivite: '',
    certifie: false,
    dateInscription: new Date(),
  };
  profilForm!: FormGroup;
  isEditing = false;
  isSaving = false;
  logoPreview: string | null = null;
  isDragOver = false;

  readonly secteurs = [
    'Agroalimentaire', 'Commerce', 'Construction & BTP', 'Éducation',
    'Énergie & Environnement', 'Finance & Assurance', 'Hôtellerie & Tourisme',
    'Industrie Manufacturière', 'Informatique & Télécommunications',
    'Santé & Pharmaceutique', 'Services', 'Textile & Habillement', 'Transport & Logistique', 'Autre'
  ];

  readonly regions = [
    'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Nabeul', 'Zaghouan',
    'Bizerte', 'Béja', 'Jendouba', 'Kef', 'Siliana', 'Sousse',
    'Monastir', 'Mahdia', 'Sfax', 'Kairouan', 'Kasserine', 'Sidi Bouzid',
    'Gabès', 'Médenine', 'Tataouine', 'Gafsa', 'Tozeur', 'Kébili'
  ];

  constructor(
    private profilService: ProfilService,
    private fb: FormBuilder,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.chargerProfil();
  }

  chargerProfil(): void {
    this.profilService.getProfil().subscribe({
      next: (data) => {
        this.profil = data;
        this.initForm();
      },
      error: (err) => console.error('Erreur chargement profil', err),
    });
  }

  initForm(): void {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    this.profilForm = this.fb.group({
      nomEntreprise: [this.profil.nomEntreprise || '', [Validators.required, Validators.minLength(2)]],
      email: [this.profil.email || '', [Validators.required, Validators.pattern(emailRegex)]],
      telephone: [this.profil.telephone || '', [Validators.required, Validators.pattern(/^[0-9+\s\-]{8,15}$/)]],
      adresse: [this.profil.adresse || ''],
      ville: [this.profil.ville || ''],
      secteurActivite: [this.profil.secteurActivite || ''],
      region: [(this.profil as any).region || ''],
      siteWeb: [this.profil.siteWeb || '', [urlValidator]],
      description: [this.profil.description || '', Validators.maxLength(500)],
      logoUrl: [this.profil.logoUrl || ''],
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (this.isEditing) {
      this.logoPreview = this.profil.logoUrl || null;
    } else {
      this.initForm();
      this.logoPreview = null;
    }
  }

  // Drag & drop
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(): void {
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver = false;
    const file = event.dataTransfer?.files[0];
    if (file) this.processLogoFile(file);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) this.processLogoFile(input.files[0]);
  }

  private processLogoFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      this.toastService.show('Veuillez sélectionner un fichier image.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.logoPreview = e.target?.result as string;
      this.profilForm.patchValue({ logoUrl: this.logoPreview });
    };
    reader.readAsDataURL(file);
  }

  removeLogo(): void {
    this.logoPreview = null;
    this.profilForm.patchValue({ logoUrl: '' });
  }

  onSubmit(): void {
    if (this.profilForm.invalid) {
      this.profilForm.markAllAsTouched();
      this.toastService.show('Veuillez corriger les champs obligatoires.', 'error');
      return;
    }

    this.isSaving = true;
    this.profilService.updateProfil(this.profilForm.value).subscribe({
      next: (data) => {
        this.profil = data;
        this.isEditing = false;
        this.isSaving = false;
        this.toastService.show('✅ Profil mis à jour avec succès !', 'success');
      },
      error: (err) => {
        console.error('Erreur mise à jour profil', err);
        this.isSaving = false;
        this.toastService.show('❌ Erreur lors de la mise à jour du profil.', 'error');
      },
    });
  }

  boosterAnnonce(): void {
    alert('🚀 Redirection vers le service de paiement pour booster une annonce...');
  }

  demanderCertification(): void {
    alert('🏅 Votre demande de badge Partenaire Certifié a été transmise aux administrateurs.');
  }

  getInitials(nom: string): string {
    if (!nom) return 'DI';
    return nom.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();
  }

  // Helpers for template error display
  hasError(field: string, error: string): boolean {
    const ctrl = this.profilForm.get(field);
    return !!(ctrl?.hasError(error) && ctrl.touched);
  }

  isInvalid(field: string): boolean {
    const ctrl = this.profilForm.get(field);
    return !!(ctrl?.invalid && ctrl.touched);
  }

  get profilRegion(): string {
    return (this.profil as any).region ?? '';
  }

  get descLength(): number {
    return this.profilForm.get('description')?.value?.length ?? 0;
  }

  /** Retourne les libellés des champs invalides pour le bandeau d'erreurs */
  get champsInvalides(): string[] {
    const labels: Record<string, string> = {
      nomEntreprise: 'Nom de l\'entreprise',
      email: 'Email de contact',
      telephone: 'Téléphone',
      adresse: 'Adresse',
      ville: 'Ville',
      secteurActivite: 'Secteur d\'activité',
      siteWeb: 'Site Web (URL invalide)',
      description: 'Description (max 500 car.)',
    };
    return Object.entries(labels)
      .filter(([key]) => this.profilForm.get(key)?.invalid)
      .map(([, label]) => label);
  }

  /** Vérifie si l'URL saisie est valide en temps réel (pour l'icône inline) */
  get siteWebValide(): boolean {
    const ctrl = this.profilForm.get('siteWeb');
    return !!ctrl?.value && !ctrl?.hasError('invalidUrl');
  }
}
