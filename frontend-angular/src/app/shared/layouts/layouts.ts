import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-layouts',
   standalone: true,  
  imports: [Navbar , CommonModule, Footer ],
  templateUrl: './layouts.html',
  styleUrl: './layouts.css',
})
export class Layouts {

}
