import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { skills } from '../../donnees.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {

  skills: any;

  softSkills = [
    { icon: 'bi-heart-fill',         label: 'Empathie' },
    { icon: 'bi-arrows-angle-expand', label: 'Adaptabilité' },
    { icon: 'bi-lightbulb-fill',     label: 'Esprit critique' },
    { icon: 'bi-puzzle-fill',        label: 'Résolution problème' },
    { icon: 'bi-globe',              label: 'Ouverture d\'esprit' },
    { icon: 'bi-translate',          label: 'Français / Anglais' },
    { icon: 'bi-people-fill',        label: 'Travail en équipe' },
    { icon: 'bi-journal-text',       label: 'Documentation' },
  ];

  ngOnInit(): void {
    this.skills = skills;
  }

  getSkillIcon(title: string): string {
    const t = title.toLowerCase().trim();
    const map: { match: string[]; icon: string }[] = [
      { match: ['langage'], icon: 'bi-file-code-fill' },
      { match: ['web', 'mobile', 'technologie'], icon: 'bi-layers-fill' },
      { match: ['base de données', 'bdd'], icon: 'bi-database-fill' },
      { match: ['outil'], icon: 'bi-tools' },
      { match: ['méthode', 'modélisation'], icon: 'bi-diagram-3-fill' },
      { match: ['environnement'], icon: 'bi-pc-display' },
      { match: ['autre'], icon: 'bi-stars' },
    ];
    return map.find(m => m.match.some(k => t.includes(k)))?.icon ?? 'bi-star-fill';
  }
}
