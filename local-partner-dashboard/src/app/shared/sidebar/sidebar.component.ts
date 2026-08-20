import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProfilService } from '../../core/services/profil.service';
import { AuthService } from '../../core/services/auth.service';
import { Profil } from '../../core/models/stats.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  profil: Profil | null = null;

  constructor(
    private profilService: ProfilService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.profilService.getProfil().subscribe({
      next: (data) => {
        this.profil = data;
      }
    });
  }

  navItems = [
    {
      label: 'Tableau de bord',
      route: '/dashboard',
      icon: 'bi-speedometer2',
    },
    {
      label: 'Mes Annonces',
      route: '/annonces',
      icon: 'bi-megaphone',
    },
    {
      label: 'Mes Leads',
      route: '/leads',
      icon: 'bi-people',
    },
    {
      label: 'Statistiques',
      route: '/statistiques',
      icon: 'bi-graph-up',
    },
    {
      label: 'Services Visibilité',
      route: '/services',
      icon: 'bi-star',
    },
    {
      label: 'Mon Profil',
      route: '/profil',
      icon: 'bi-building',
    },
  ];

  getInitials(nom: string | undefined): string {
    if (!nom) return 'DI';
    return nom.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase();
  }

  deconnexion(event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.authService.logout();
  }
}
