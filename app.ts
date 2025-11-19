import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { Skills } from './skills/skills';
import { Footer } from './footer/footer';
import { Achivements } from './achivements/achivements';
import { Background } from './background/background';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Skills, Footer, Achivements, Background],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('my-first-app');
}
