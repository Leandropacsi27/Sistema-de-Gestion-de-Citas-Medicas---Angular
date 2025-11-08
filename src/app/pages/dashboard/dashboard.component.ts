import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PacienteService } from '../../services/paciente.service';
import { DoctorService } from '../../services/doctor.service';
import { CitaService } from '../../services/cita.service';
import { Paciente } from '../../models/paciente';
import { Doctor } from '../../models/doctor';
import { Cita } from '../../models/cita';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalPacientes: number = 0;
  totalDoctores: number = 0;
  totalCitas: number = 0;
  citasRecientes: Cita[] = [];
  loading: boolean = true;

  constructor(
    private pacienteService: PacienteService,
    private doctorService: DoctorService,
    private citaService: CitaService
  ) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {
    this.loading = true;
    
    Promise.all([
      this.pacienteService.getAll().toPromise(),
      this.doctorService.getAll().toPromise(),
      this.citaService.getAll().toPromise()
    ]).then(([pacientes, doctores, citas]) => {
      this.totalPacientes = pacientes?.length || 0;
      this.totalDoctores = doctores?.length || 0;
      this.totalCitas = citas?.length || 0;
      this.citasRecientes = citas?.slice(0, 5) || []; // Últimas 5 citas
      this.loading = false;
    }).catch(error => {
      console.error('Error cargando estadísticas:', error);
      this.loading = false;
    });
  }

  formatearFecha(fechaHora: string): string {
    const fecha = new Date(fechaHora);
    return fecha.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}