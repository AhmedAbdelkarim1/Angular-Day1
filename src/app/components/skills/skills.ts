import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
skillCategories = [
    {
      name: 'Frontend',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Angular', 'Bootstrap']
    },
    {
      name: 'Backend',
      skills: ['Asp.net core', 'SQL Server', 'Entity Framework', 'REST APIs']
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code']
    }
  ];
}
