import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Paciente } from '../../models/paciente';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-listar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './paciente-listar.component.html',
  styleUrls: ['./paciente-listar.component.css']
})
export class PacienteListarComponent implements OnInit {
  pacientes: Paciente[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private pacienteService: PacienteService) {}

  ngOnInit(): void {
    this.cargarPacientes();
  }

  cargarPacientes(): void {
    this.loading = true;
    this.pacienteService.getAll().subscribe({
      next: (data) => {
        this.pacientes = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar los pacientes';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  eliminarPaciente(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este paciente?')) {
      this.pacienteService.delete(id).subscribe({
        next: () => {
          this.pacientes = this.pacientes.filter(p => p.id !== id);
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar el paciente');
        }
      });
    }
  }
}