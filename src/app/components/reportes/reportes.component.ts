import { Component, OnInit } from '@angular/core';
import { BeneficiarioService } from '../../services/beneficiario.service';
import { Beneficiario } from '../../models/beneficiario.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportes.component.html',
  styleUrl: './reportes.component.css'
})
export class ReportesComponent implements OnInit {

  // Variables para guardar las estadísticas
  totalBeneficiarios = 0;
  totalPagados = 0;
  totalPendientes = 0;

  // Objeto para guardar la cuenta por distrito
  conteoPorDistrito: { [distrito: string]: number } = {};
  
  // Guardamos los distritos en una lista para poder usarla en el HTML
  distritos: string[] = [];

  constructor(private beneficiarioService: BeneficiarioService) { }

  ngOnInit(): void {
    this.cargarReportes();
  }

  cargarReportes(): void {
    // 1. Obtenemos TODOS los beneficiarios
    this.beneficiarioService.getAllBeneficiarios().subscribe({
      next: (data) => {
        // 2. Procesamos los datos
        this.procesarDatos(data);
      },
      error: (err) => {
        console.error("Error al cargar datos para reportes:", err);
      }
    });
  }

  procesarDatos(beneficiarios: Beneficiario[]): void {
    this.totalBeneficiarios = beneficiarios.length;
    
    // Reiniciamos contadores
    this.totalPagados = 0;
    this.totalPendientes = 0;
    this.conteoPorDistrito = {};

    // 3. Recorremos los datos uno por uno
    for (const b of beneficiarios) {
      
      // Conteo por Estado de Pago
      if (b.estadoPago === 'Pagado') {
        this.totalPagados++;
      } else {
        this.totalPendientes++;
      }

      // Conteo por Distrito
      const distrito = b.distrito;
      if (this.conteoPorDistrito[distrito]) {
        // Si el distrito ya existe en nuestro conteo, le sumamos 1
        this.conteoPorDistrito[distrito]++;
      } else {
        // Si es la primera vez que vemos este distrito, lo inicializamos en 1
        this.conteoPorDistrito[distrito] = 1;
      }
    }

    // 4. Creamos una lista de los distritos para el HTML
    this.distritos = Object.keys(this.conteoPorDistrito);
  }
}