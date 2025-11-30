import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/layouts/navbar/navbar';
import { Footer } from './shared/layouts/footer/footer';
import { Layouts } from './shared/layouts/layouts';

@Component({
  selector: 'app-root',
  standalone: true,                    
  imports: [CommonModule, Navbar, Footer, RouterOutlet , Layouts],                
  templateUrl: './app.html', 
  styleUrls: ['./app.css']             
})
export class App {
  protected readonly title = signal('medina-finder');
}
