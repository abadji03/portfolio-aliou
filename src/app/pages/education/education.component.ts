import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { formations } from '../../donnees.model';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent implements OnInit {

  formations: any;

  publications = [
    {
      title: 'Information and Discussion Platform in the Context of Monitoring PLHIV in Border Areas and During COVID-19',
      venue: 'Springer – 2022',
      year: '2022',
      doi: 'https://doi.org/10.1007/978-3-030-96293-7_11'
    },
    {
      title: 'State-of-the-Art of the Impact of HIV and Its Treatment on the Voice of PLHIV',
      venue: 'Springer – 2021',
      year: '2021',
      doi: 'https://doi.org/10.1007/978-981-16-2377-6_15'
    },
    {
      title: 'Automatic Speaker Recognition (ASR): Application in the monitoring of PLHIV in the cross-border area',
      venue: 'ACM – 2021',
      year: '2021',
      doi: 'https://doi.org/10.1145/3447568.3448544'
    }
  ];

  ngOnInit(): void {
    this.formations = formations;
  }

  getEducationIcon(diplome: string): string {
    const d = diplome.toLowerCase();
    if (d.includes('ingénieur') || d.includes('ingenieur')) return 'bi-gear-wide-connected';
    if (d.includes('master'))       return 'bi-mortarboard-fill';
    if (d.includes('doctorat'))     return 'bi-file-earmark-medical-fill';
    if (d.includes('licence'))      return 'bi-book-fill';
    if (d.includes('certification') || d.includes('certif')) return 'bi-award-fill';
    return 'bi-bookmark-fill';
  }
}
