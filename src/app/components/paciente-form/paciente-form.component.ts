import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Paciente } from '../../models/paciente';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './paciente-form.component.html',
  styleUrls: ['./paciente-form.component.css']
})
export class PacienteFormComponent implements OnInit {
  paciente: Paciente = {
    nombre: '',
    email: '',
    telefono: ''
  };
  
  isEdit: boolean = false;
  loading: boolean = false;
  error: string = '';

  constructor(
    private pacienteService: PacienteService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.cargarPaciente(Number(id));
    }
  }

  cargarPaciente(id: number): void {
    this.loading = true;
    this.pacienteService.getById(id).subscribe({
      next: (data) => {
        this.paciente = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar el paciente';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  guardarPaciente(): void {
    this.loading = true;
    
    if (this.isEdit) {
      // Actualizar
      this.pacienteService.update(this.paciente.id!, this.paciente).subscribe({
        next: () => {
          this.router.navigate(['/pacientes']);
        },
        error: (error) => {
          this.error = 'Error al actualizar el paciente';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    } else {
      // Crear nuevo
      this.pacienteService.create(this.paciente).subscribe({
        next: () => {
          this.router.navigate(['/pacientes']);
        },
        error: (error) => {
          this.error = 'Error al crear el paciente';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/pacientes']);
  }
}