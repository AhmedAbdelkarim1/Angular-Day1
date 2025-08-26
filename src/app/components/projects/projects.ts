import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
projects = [
    {
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce website built with Angular and Asp.net Core. Includes product catalog, shopping cart, and user authentication.',
      imageUrl: 'https://placehold.co/600x400/343a40/ffffff/png?text=Project+1',
      projectUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'A simple and intuitive task management application to help you stay organized. Built with Angular and Firebase for real-time data sync.',
      imageUrl: 'https://placehold.co/600x400/343a40/ffffff/png?text=Project+2',
      projectUrl: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'The very portfolio you are looking at! A static site generated with Angular to showcase my skills and projects.',
      imageUrl: 'https://placehold.co/600x400/343a40/ffffff/png?text=Project+3',
      projectUrl: '#'
    }
  ];
}
