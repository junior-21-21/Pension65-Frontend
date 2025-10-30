import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importa RouterLink

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink], // Añádelo a los imports
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

}