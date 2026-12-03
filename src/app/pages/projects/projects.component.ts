import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { projets } from '../../donnees.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {

  allProjets: any[] = [];
  filteredProjets: any[] = [];
  activeFilter = 'all';

  filters = [
    { value: 'all',      label: 'Tous',       icon: 'bi-grid-3x3-gap' },
    { value: 'web',      label: 'Web',         icon: 'bi-globe'        },
    { value: 'mobile',   label: 'Mobile',      icon: 'bi-phone'        },
    { value: 'research', label: 'Recherche',   icon: 'bi-journal-text' },
  ];

  ngOnInit(): void {
    this.allProjets = projets;
    this.filteredProjets = projets;
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    this.filteredProjets = filter === 'all'
      ? this.allProjets
      : this.allProjets.filter(p => p.type === filter);
  }

  getProjectIcon(type: string): string {
    const map: Record<string, string> = {
      web:      'bi-globe2',
      mobile:   'bi-phone-fill',
      research: 'bi-journal-richtext',
      desktop:  'bi-pc-display',
    };
    return map[type] ?? 'bi-code-square';
  }
}
