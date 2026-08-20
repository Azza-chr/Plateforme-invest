import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AnnonceService } from '../../core/services/annonce.service';
import { Annonce, TypeAnnonce, StatutAnnonce, PieceJointe } from '../../core/models/annonce.model';
import { ToastService } from '../../core/services/toast.service';

import { ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ApercuAnnonceComponent } from './apercu-annonce/apercu-annonce.component';

@Component({
 selector: 'app-annonces',
 standalone: true,
 imports: [CommonModule, ReactiveFormsModule, RouterLink, DatePipe, ApercuAnnonceComponent],
 templateUrl: './annonces.component.html',
 styleUrls: ['./annonces.component.css'],
})
export class AnnoncesComponent implements OnInit {
 annonces: Annonce[] = [];
 filteredAnnonces: Annonce[] = [];
 filtreActuel: string = 'tous';
 showForm = false;
 editMode = false;
 editId: number | null = null;
 annonceForm!: FormGroup;
 typeActuel: string = '';
 annonceApercu: any | null = null;

 @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
 selectedFiles: FileList | null = null;
 existingFiles: PieceJointe[] = [];

 // Toast notification (délégué au ToastService global)

 constructor(private annonceService: AnnonceService, private fb: FormBuilder, private cd: ChangeDetectorRef, private route: ActivatedRoute, private router: Router, private toastService: ToastService) {}

 ngOnInit(): void {
  this.chargerAnnonces();
  this.initForm();
  // Afficher le toast après navigation si un message est passé via l'état
  const navState = history.state;
  if (navState?.toastMsg) {
   setTimeout(() => this.showToast(navState.toastMsg, navState.toastType || 'success'), 100);
  }
 }

 private firstLoad = true;

 chargerAnnonces(): void {
  this.annonceService.getAnnonces().subscribe({
   next: (data) => {
    this.annonces = data;
    this.filtrer(this.filtreActuel);

    // If edit mode or new mode was requested via URL, apply it once data is loaded (only on first load)
    if (this.firstLoad) {
     this.firstLoad = false;
     const editId = this.route.snapshot.queryParams['edit'];
     const isNew = this.route.snapshot.queryParams['new'];
     
     if (editId) {
      const annonce = this.annonces.find(a => a.id === +editId);
      if (annonce) {
       this.editerAnnonce(annonce);
      }
     } else if (isNew === 'true') {
      this.ouvrirNouveauFormulaire();
     }
    }
   },
   error: (err) => {
    console.error('Erreur chargement annonces', err);
    this.showToast('Erreur lors du chargement des annonces.', 'error');
   },
  });
 }

 initForm(): void {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  this.annonceForm = this.fb.group({
   titre: ['', Validators.required],
   type: ['', Validators.required],
   contact: ['', [Validators.required, Validators.pattern(emailRegex)]],
   description: [''],
   secteur: [''],
   region: [''],
   montantRecherche: [null],
   roiEstime: [null],
   dureeProjet: [null],
   typeCollaboration: [''],
   profilRecherche: [''],
   typeProjetTouristique: [''],
   capaciteAccueil: [null],
  });

  this.typeActuel = '';
  this.annonceForm.get('type')!.valueChanges.subscribe((type: string) => {
   this.typeActuel = type;
  });
 }

 onFileChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  const MAX_SIZE_MB = 10;
  const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;
  const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  const ALLOWED_EXTS = ['.pdf', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.doc', '.docx', '.xls', '.xlsx', '.zip', '.txt'];
  const invalidFiles: string[] = [];

  Array.from(input.files).forEach(file => {
   const lowerName = file.name.toLowerCase();
   const hasValidExt = ALLOWED_EXTS.some(ext => lowerName.endsWith(ext));
   const hasValidType = ALLOWED_TYPES.includes(file.type) || file.type.startsWith('image/');

   if (file.size > MAX_SIZE_BYTES) {
    invalidFiles.push(`${file.name} (taille dépasse ${MAX_SIZE_MB} Mo)`);
   } else if (!hasValidType && !hasValidExt) {
    invalidFiles.push(`${file.name} (type non autorisé)`);
   }
  });

  if (invalidFiles.length > 0) {
   this.showToast(`Fichiers rejetés : ${invalidFiles.join(', ')}`, 'error');
   input.value = '';
   this.selectedFiles = null;
   return;
  }

  this.selectedFiles = input.files;
 }

 filtrer(statut: string): void {
  this.filtreActuel = statut;
  if (statut === 'tous') {
   this.filteredAnnonces = [...this.annonces];
  } else {
   this.filteredAnnonces = this.annonces.filter((a) => a.statut === statut);
  }
 }

 ouvrirNouveauFormulaire(): void {
  this.editMode = false;
  this.editId = null;
  this.annonceForm.reset();
  this.typeActuel = '';
  this.selectedFiles = null;
  this.existingFiles = [];
  this.showForm = true;
  if (this.fileInput) {
   this.fileInput.nativeElement.value = '';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
 }

 fermerFormulaire(): void {
  this.showForm = false;
  this.editMode = false;
  this.editId = null;
  this.annonceForm.reset();
  this.typeActuel = '';
  this.selectedFiles = null;
  this.existingFiles = [];
  this.router.navigate([], {
   relativeTo: this.route,
   queryParams: { edit: null, new: null },
   queryParamsHandling: 'merge'
  });
 }

 toggleForm(): void {
  if (this.showForm && !this.editMode) {
   this.fermerFormulaire();
  } else {
   this.ouvrirNouveauFormulaire();
  }
 }

 editerAnnonce(annonce: Annonce, event?: Event): void {
  if (event) {
   event.stopPropagation();
   event.preventDefault();
  }
  this.editMode = true;
  this.editId = annonce.id;
  this.showForm = true;
  this.typeActuel = annonce.type;
  this.existingFiles = annonce.piecesJointes || [];
  this.annonceForm.patchValue({
   titre: annonce.titre,
   description: annonce.description,
   type: annonce.type,
   secteur: annonce.secteur,
   region: annonce.region,
   contact: annonce.contact,
   montantRecherche: annonce.montantRecherche,
   roiEstime: annonce.roiEstime,
   dureeProjet: annonce.dureeProjet,
   typeCollaboration: annonce.typeCollaboration,
   profilRecherche: annonce.profilRecherche,
   typeProjetTouristique: annonce.typeProjetTouristique,
   capaciteAccueil: annonce.capaciteAccueil,
  });
  this.cd.detectChanges();
  window.scrollTo({ top: 0, behavior: 'smooth' });
 }

 afficherApercu(): void {
  if (this.annonceForm.valid) {
   this.annonceApercu = this.annonceForm.value;
  }
 }

 voirApercu(annonce: Annonce, event?: Event): void {
  if (event) {
   event.stopPropagation();
   event.preventDefault();
  }
  this.annonceApercu = { ...annonce };
  this.cd.detectChanges();
 }

 fermerApercu(): void {
  this.annonceApercu = null;
  this.cd.detectChanges();
 }

 soumettreDepuisApercu(): void {
  if (!this.annonceApercu) return;
  // Cas 1 : aperçu d'une annonce existante (brouillon depuis le tableau)
  if (this.annonceApercu.id) {
   this.annonceService.soumettre(this.annonceApercu.id).subscribe({
    next: () => {
     this.fermerApercu();
     this.chargerAnnonces();
     this.showToast('Annonce soumise pour validation.', 'success');
    },
    error: (err) => {
     console.error('Erreur soumission depuis aperçu', err);
     this.showToast('Erreur lors de la soumission.', 'error');
    }
   });
  } else {
   // Cas 2 : aperçu depuis le formulaire de création → soumettre le formulaire
   this.fermerApercu();
   this.onSubmit(true);
  }
 }

   onSubmit(soumettreValidation: boolean = false): void {
     // Déclenche l'affichage de tous les messages d'erreur inline
     if (this.annonceForm.invalid) {
       this.annonceForm.markAllAsTouched();
       this.showToast('Veuillez corriger les champs obligatoires avant de continuer.', 'error');
       return;
     }

    const val = this.annonceForm.value;
    if (this.editMode && this.editId !== null) {
      const editId = this.editId;
      this.annonceService.modifierAnnonce(editId, val).subscribe({
        next: () => {
          const finaliseModification = () => {
            if (soumettreValidation) {
              this.annonceService.soumettre(editId).subscribe({
                next: () => {
                  this.fermerFormulaire();
                  this.chargerAnnonces();
                  setTimeout(() => this.showToast('Annonce modifiée et soumise pour validation. ✔', 'success'), 150);
                },
                error: (err) => {
                  console.error('Erreur soumission', err);
                  this.fermerFormulaire();
                  this.chargerAnnonces();
                  setTimeout(() => this.showToast('Annonce modifiée, mais échec de la soumission.', 'error'), 150);
                }
              });
            } else {
              this.fermerFormulaire();
              this.chargerAnnonces();
              setTimeout(() => this.showToast('Annonce enregistrée avec succès. ✔', 'success'), 150);
            }
          };

          if (this.selectedFiles && this.selectedFiles.length > 0) {
            this.annonceService.uploadPiecesJointes(editId, this.selectedFiles).subscribe({
              next: () => finaliseModification(),
              error: (err) => {
                console.error('Erreur upload fichiers', err);
                this.chargerAnnonces();
                this.fermerFormulaire();
                this.showToast('Annonce modifiée, mais erreur lors de l\'upload des fichiers.', 'error');
              }
            });
          } else {
            finaliseModification();
          }
        },
        error: (err) => {
          console.error('Erreur modification annonce', err);
          this.showToast('Erreur lors de la modification.', 'error');
        },
      });
    } else {
      this.annonceService.creerAnnonce(val).subscribe({
        next: (annonce) => {
          const finaliseCreation = () => {
            if (soumettreValidation) {
              this.annonceService.soumettre(annonce.id).subscribe({
                next: () => {
                  this.fermerFormulaire();
                  this.chargerAnnonces();
                  setTimeout(() => this.showToast('Annonce créée et soumise pour validation. ✔', 'success'), 150);
                },
                error: (err) => {
                  console.error('Erreur soumission', err);
                  this.chargerAnnonces();
                  this.fermerFormulaire();
                  this.showToast('Annonce créée, mais échec de la soumission.', 'error');
                }
              });
            } else {
              this.fermerFormulaire();
              this.chargerAnnonces();
              setTimeout(() => this.showToast('Annonce créée et sauvegardée en brouillon. ✔', 'success'), 150);
            }
          };

          if (this.selectedFiles && this.selectedFiles.length > 0) {
            this.annonceService.uploadPiecesJointes(annonce.id, this.selectedFiles).subscribe({
              next: () => finaliseCreation(),
              error: (err) => {
                console.error('Erreur upload fichiers', err);
                this.chargerAnnonces();
                this.fermerFormulaire();
                this.showToast('Annonce créée, mais erreur lors de l\'upload des fichiers.', 'error');
              }
            });
          } else {
            finaliseCreation();
          }
        },
        error: (err) => {
          console.error('Erreur création annonce', err);
          this.showToast('Erreur lors de la création.', 'error');
        },
      });
    }
  }

 soumettre(annonce: Annonce, event?: Event): void {
  if (event) {
   event.stopPropagation();
   event.preventDefault();
  }
  this.annonceService.soumettre(annonce.id).subscribe({
   next: () => {
    this.chargerAnnonces();
    setTimeout(() => this.showToast('Annonce soumise pour validation. ✔', 'success'), 300);
   },
   error: (err) => {
    console.error('Erreur soumission annonce', err);
    setTimeout(() => this.showToast('Erreur lors de la soumission.', 'error'), 100);
   },
  });
 }

 archiver(annonce: Annonce, event?: Event): void {
  if (event) {
   event.stopPropagation();
   event.preventDefault();
  }
  this.annonceService.archiver(annonce.id).subscribe({
   next: () => {
    this.chargerAnnonces();
    setTimeout(() => this.showToast('Annonce archivée avec succès. ✔', 'success'), 300);
   },
   error: (err) => {
    console.error('Erreur archivage annonce', err);
    setTimeout(() => this.showToast('Erreur lors de l\'archivage.', 'error'), 100);
   },
  });
 }

 supprimer(annonce: Annonce, event?: Event): void {
  if (event) {
   event.stopPropagation();
   event.preventDefault();
  }
  this.annonceService.supprimer(annonce.id).subscribe({
   next: () => {
    this.chargerAnnonces();
    setTimeout(() => this.showToast('Annonce supprimée avec succès. ✔', 'success'), 300);
   },
   error: (err) => {
    console.error('Erreur suppression annonce', err);
    setTimeout(() => this.showToast('Erreur lors de la suppression.', 'error'), 100);
   },
  });
 }

  simulerValidation(annonce: Annonce, approuver: boolean, event?: Event): void {
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    if (approuver) {
      this.annonceService.approuver(annonce.id!).subscribe({
        next: () => {
          this.chargerAnnonces();
          this.showToast('Annonce approuvée avec succès (Simulé).', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showToast('Erreur lors de la validation.', 'error');
        }
      });
    } else {
      const motif = prompt('Entrez le motif du rejet :') || 'Dossier incomplet.';
      this.annonceService.rejeter(annonce.id!, motif).subscribe({
        next: () => {
          this.chargerAnnonces();
          this.showToast('Annonce rejetée avec succès (Simulé).', 'success');
        },
        error: (err) => {
          console.error(err);
          this.showToast('Erreur lors du rejet.', 'error');
        }
      });
    }
  }

 showToast(message: string, type: 'success' | 'error'): void {
  this.toastService.show(message, type);
 }

 getTypeLabel(type: TypeAnnonce): string {
  const labels: Record<TypeAnnonce, string> = {
   investissement: 'Investissement',
   collaboration: 'Collaboration',
   tourisme: 'Tourisme',
  };
  return labels[type] || type;
 }

  getStatutLabel(statut: StatutAnnonce): string {
   const labels: Record<StatutAnnonce, string> = {
    brouillon: 'Brouillon',
    en_attente: 'En attente',
    publiee: 'Publiée',
    rejetee: 'Rejetée',
    archivee: 'Archivée',
   };
   return labels[statut] || statut;
  }

  supprimerFichierExistante(fileId: number, event?: Event): void {
   if (event) {
    event.stopPropagation();
    event.preventDefault();
   }
   if (!confirm('Voulez-vous vraiment supprimer cette pièce jointe ?')) return;
   this.annonceService.supprimerFichier(fileId).subscribe({
    next: () => {
     this.existingFiles = this.existingFiles.filter((f) => f.id !== fileId);
     this.chargerAnnonces();
     this.showToast('Pièce jointe supprimée avec succès.', 'success');
    },
    error: (err) => {
     console.error('Erreur suppression fichier', err);
     this.showToast('Erreur lors de la suppression de la pièce jointe.', 'error');
    }
   });
  }

  formatTaille(bytes: number): string {
   if (bytes < 1024) return bytes + ' o';
   if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' Ko';
   return (bytes / (1024 * 1024)).toFixed(1) + ' Mo';
  }

  getFileIcon(typeFichier: string): string {
   if (typeFichier === 'application/pdf') return 'bi-file-earmark-pdf-fill';
   if (typeFichier.startsWith('image/')) return 'bi-file-earmark-image-fill';
   return 'bi-file-earmark-fill';
  }

  getDownloadUrl(fileId: number): string {
   return this.annonceService.getDownloadUrl(fileId);
  }

  // ── Helpers validation formulaire ──────────────────
  hasError(field: string, error: string): boolean {
    const ctrl = this.annonceForm.get(field);
    return !!(ctrl?.hasError(error) && (ctrl.touched || ctrl.dirty));
  }

  isInvalid(field: string): boolean {
    const ctrl = this.annonceForm.get(field);
    return !!(ctrl?.invalid && (ctrl.touched || ctrl.dirty));
  }
}
