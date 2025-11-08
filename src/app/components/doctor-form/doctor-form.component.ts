import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Doctor } from '../../models/doctor';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-doctor-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './doctor-form.component.html',
  styleUrls: ['./doctor-form.component.css']
})
export class DoctorFormComponent implements OnInit {
  doctor: Doctor = {
    nombre: '',
    especialidad: ''
  };
  
  isEdit: boolean = false;
  loading: boolean = false;
  error: string = '';

  // Especialidades predefinidas
  especialidades: string[] = [
    'Cardiología',
    'Pediatría',
    'Dermatología',
    'Neurología',
    'Ortopedia',
    'Ginecología',
    'Oftalmología',
    'Psiquiatría',
    'Medicina General',
    'Cirugía'
  ];

  constructor(
    private doctorService: DoctorService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.cargarDoctor(Number(id));
    }
  }

  cargarDoctor(id: number): void {
    this.loading = true;
    this.doctorService.getById(id).subscribe({
      next: (data) => {
        this.doctor = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar el doctor';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  guardarDoctor(): void {
    this.loading = true;
    
    if (this.isEdit) {
      // Actualizar
      this.doctorService.update(this.doctor.id!, this.doctor).subscribe({
        next: () => {
          this.router.navigate(['/doctores']);
        },
        error: (error) => {
          this.error = 'Error al actualizar el doctor';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    } else {
      // Crear nuevo
      this.doctorService.create(this.doctor).subscribe({
        next: () => {
          this.router.navigate(['/doctores']);
        },
        error: (error) => {
          this.error = 'Error al crear el doctor';
          this.loading = false;
          console.error('Error:', error);
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/doctores']);
  }
}