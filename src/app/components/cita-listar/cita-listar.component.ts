import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Cita } from '../../models/cita';
import { CitaService } from '../../services/cita.service';

@Component({
  selector: 'app-cita-listar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cita-listar.component.html',
  styleUrls: ['./cita-listar.component.css']
})
export class CitaListarComponent implements OnInit {
  citas: Cita[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private citaService: CitaService) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas(): void {
    this.loading = true;
    this.citaService.getAll().subscribe({
      next: (data) => {
        this.citas = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar las citas';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  eliminarCita(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta cita?')) {
      this.citaService.delete(id).subscribe({
        next: () => {
          this.citas = this.citas.filter(c => c.id !== id);
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar la cita');
        }
      });
    }
  }

  formatearFecha(fechaHora: string): string {
    const fecha = new Date(fechaHora);
    return fecha.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}