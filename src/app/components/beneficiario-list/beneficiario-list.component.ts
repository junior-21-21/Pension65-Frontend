import { Component, OnInit } from '@angular/core';
import { BeneficiarioService } from '../../services/beneficiario.service';
import { Beneficiario } from '../../models/beneficiario.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Importa FormsModule

@Component({
  selector: 'app-beneficiario-list',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink,
    FormsModule // Añádelo aquí para que [(ngModel)] funcione
  ],
  templateUrl: './beneficiario-list.component.html',
  styleUrl: './beneficiario-list.component.css'
})
export class BeneficiarioListComponent implements OnInit {

  filtroDistrito: string = '';
  filtroEstado: string = '';

  beneficiarios: Beneficiario[] = []; // La lista que se muestra
  beneficiariosOriginales: Beneficiario[] = []; // La lista de respaldo

  constructor(private beneficiarioService: BeneficiarioService) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.beneficiarioService.getAllBeneficiarios()
      .subscribe({
        next: (data) => {
          this.beneficiarios = data;
          this.beneficiariosOriginales = data;
        },
        error: (err) => {
          console.error('Error al cargar beneficiarios:', err);
        }
      });
  }

  aplicarFiltros(): void {
    let beneficiariosFiltrados = [...this.beneficiariosOriginales];

    if (this.filtroDistrito) {
      beneficiariosFiltrados = beneficiariosFiltrados.filter(b =>
        b.distrito.toLowerCase().includes(this.filtroDistrito.toLowerCase())
      );
    }

    if (this.filtroEstado) {
      beneficiariosFiltrados = beneficiariosFiltrados.filter(b =>
        b.estadoPago === this.filtroEstado
      );
    }
    this.beneficiarios = beneficiariosFiltrados;
  }

  eliminarBeneficiario(dni: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar este beneficiario?')) {
      
      this.beneficiarioService.deleteBeneficiario(dni).subscribe({
        next: () => {
          alert('Beneficiario eliminado con éxito.');
          
          this.beneficiariosOriginales = this.beneficiariosOriginales.filter(b => b.dni !== dni);
          this.aplicarFiltros(); 
        },
        error: (err) => {
          console.error('Error al eliminar:', err);
          alert('No se pudo eliminar el beneficiario.');
        }
      });
    }
  }
}