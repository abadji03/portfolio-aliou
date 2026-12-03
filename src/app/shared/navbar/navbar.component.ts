import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {

  isScrolled = false;
  isDark = true;
  menuOpen = false;
  activeSection = 'home';

  navItems = [
    { id: 'home',       href: '#home',       label: 'Accueil'      },
    { id: 'about',      href: '#about',       label: 'À propos'     },
    { id: 'skills',     href: '#skills',      label: 'Compétences'  },
    { id: 'experience', href: '#experience',  label: 'Expériences'  },
    { id: 'education',  href: '#education',   label: 'Formations'   },
    { id: 'projects',   href: '#projects',    label: 'Projets'      },
  ];

  ngOnInit() {
    // Initialise le thème sombre par défaut (guard SSR)
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      document.body.classList.remove('light-theme');
    }
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 50;
    this.updateActiveSection();
  }

  updateActiveSection() {
    if (typeof document === 'undefined') return;
    const sections = ['home', 'about', 'skills', 'experience', 'education', 'projects', 'contact'];
    for (const id of sections.reverse()) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 120) {
        this.activeSection = id;
        break;
      }
    }
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    if (typeof document === 'undefined') return;
    if (this.isDark) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
