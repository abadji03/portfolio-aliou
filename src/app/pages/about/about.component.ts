import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  traits = [
    { icon: 'bi-eye-fill',         label: 'Vision stratégique' },
    { icon: 'bi-graph-up-arrow',   label: 'Détermination'      },
    { icon: 'bi-lightbulb-fill',   label: 'Analyse critique'   },
    { icon: 'bi-puzzle-fill',      label: 'Résolution problème' },
    { icon: 'bi-people-fill',      label: 'Empathie'           },
    { icon: 'bi-arrows-angle-expand', label: 'Adaptabilité'    },
  ];

  interests = [
    { icon: 'bi-code-slash',        label: 'Développement'     },
    { icon: 'bi-robot',             label: 'Intelligence Artificielle' },
    { icon: 'bi-book-fill',         label: 'Recherche'         },
    { icon: 'bi-trophy-fill',       label: 'Sport'             },
    { icon: 'bi-lightbulb-fill',    label: 'Entrepreneuriat'   },
  ];
}
