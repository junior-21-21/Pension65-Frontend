import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BeneficiarioService } from '../../services/beneficiario.service';
import { Beneficiario } from '../../models/beneficiario.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-beneficiario-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, // Para formularios reactivos
    RouterLink
  ],
  templateUrl: './beneficiario-form.component.html',
  styleUrl: './beneficiario-form.component.css'
})
export class BeneficiarioFormComponent implements OnInit {

  beneficiarioForm: FormGroup;
  esModoEdicion = false;
  dniActual: string | null = null; 

  constructor(
    private fb: FormBuilder,
    private beneficiarioService: BeneficiarioService,
    private router: Router,
    private route: ActivatedRoute // Para leer la URL
  ) {
    this.beneficiarioForm = this.fb.group({
      dni: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]],
      nombres: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(65)]],
      direccion: [''],
      distrito: ['', Validators.required],
      estadoPago: ['Pendiente', Validators.required]
    });
  }

  ngOnInit(): void {
    // Revisa si la URL tiene un 'dni'
    this.dniActual = this.route.snapshot.paramMap.get('dni');

    if (this.dniActual) {
      // Si hay DNI, estamos en modo Edición
      this.esModoEdicion = true;
      
      this.beneficiarioService.getBeneficiarioByDni(this.dniActual).subscribe({
        next: (data) => {
          this.beneficiarioForm.patchValue(data);
          this.beneficiarioForm.get('dni')?.disable();
        },
        error: () => alert('Error al cargar el beneficiario.')
      });
    }
  }

  onSubmit(): void {
    if (this.beneficiarioForm.invalid) {
      this.beneficiarioForm.markAllAsTouched();
      return;
    }

    if (this.esModoEdicion && this.dniActual) {
      // LÓGICA DE ACTUALIZAR (PUT)
      const beneficiario: Beneficiario = this.beneficiarioForm.getRawValue();
      
      this.beneficiarioService.updateBeneficiario(this.dniActual, beneficiario)
        .subscribe({
          next: () => {
            alert('Beneficiario actualizado con éxito');
            this.router.navigate(['/beneficiarios']);
          },
          error: (err) => {
            console.error('Error al actualizar:', err);
            alert('Error al actualizar: ' + err.message);
          }
        });

    } else {
      // LÓGICA DE CREAR (POST)
      const beneficiario: Beneficiario = this.beneficiarioForm.value;

      this.beneficiarioService.createBeneficiario(beneficiario)
        .subscribe({
          next: () => {
            alert('Beneficiario registrado con éxito');
            this.router.navigate(['/beneficiarios']); 
          },
          error: (err) => {
            console.error('Error al registrar:', err);
            alert('Error al registrar: ' + err.message);
          }
        });
    }
  }

  esCampoInvalido(campo: string): boolean {
    const control = this.beneficiarioForm.get(campo);
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }
}