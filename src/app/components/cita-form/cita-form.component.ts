import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Cita } from '../../models/cita';
import { Paciente } from '../../models/paciente';
import { Doctor } from '../../models/doctor';
import { CitaService } from '../../services/cita.service';
import { PacienteService } from '../../services/paciente.service';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.css']
})
export class CitaFormComponent implements OnInit {
  cita: Cita = {
    fechaHora: '',
    motivo: '',
    paciente: { id: 0, nombre: '', email: '', telefono: '' },
    doctor: { id: 0, nombre: '', especialidad: '' }
  };
  
  pacientes: Paciente[] = [];
  doctores: Doctor[] = [];
  
  isEdit: boolean = false;
  loading: boolean = false;
  loadingData: boolean = true;
  error: string = '';

  // Variable separada para el input datetime-local
  fechaHoraInput: string = '';

  constructor(
    private citaService: CitaService,
    private pacienteService: PacienteService,
    private doctorService: DoctorService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  cargarDatosIniciales(): void {
    this.loadingData = true;
    
    Promise.all([
      this.pacienteService.getAll().toPromise(),
      this.doctorService.getAll().toPromise()
    ]).then(([pacientesData, doctoresData]) => {
      this.pacientes = pacientesData || [];
      this.doctores = doctoresData || [];
      this.loadingData = false;
      
      const id = this.route.snapshot.params['id'];
      if (id) {
        this.isEdit = true;
        this.cargarCita(Number(id));
      }
    }).catch(error => {
      this.error = 'Error al cargar los datos iniciales';
      this.loadingData = false;
      console.error('Error:', error);
    });
  }

  cargarCita(id: number): void {
    this.loading = true;
    this.citaService.getById(id).subscribe({
      next: (data) => {
        this.cita = data;
        // Convertir la fecha al formato del input
        if (this.cita.fechaHora) {
          const fecha = new Date(this.cita.fechaHora);
          this.fechaHoraInput = fecha.toISOString().slice(0, 16);
        }
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar la cita';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  onFechaHoraChange(): void {
    // Actualizar la cita.fechaHora cuando cambia el input
    if (this.fechaHoraInput) {
      this.cita.fechaHora = new Date(this.fechaHoraInput).toISOString();
    }
  }

  guardarCita(): void {
    this.loading = true;
    
    if (this.isEdit) {
      this.citaService.update(this.cita.id!, this.cita).subscribe({
        next: () => {
          this.router.navigate(['/citas']);
        },
        error: (error) => {
          this.error = 'Error al actualizar la cita';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    } else {
      this.citaService.create(this.cita).subscribe({
        next: () => {
          this.router.navigate(['/citas']);
        },
        error: (error) => {
          this.error = 'Error al crear la cita';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/citas']);
  }
}