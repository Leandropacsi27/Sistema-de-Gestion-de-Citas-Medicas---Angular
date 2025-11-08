import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Doctor } from '../../models/doctor';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-doctor-listar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './doctor-listar.component.html',
  styleUrls: ['./doctor-listar.component.css']
})
export class DoctorListarComponent implements OnInit {
  doctores: Doctor[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.cargarDoctores();
  }

  cargarDoctores(): void {
    this.loading = true;
    this.doctorService.getAll().subscribe({
      next: (data) => {
        this.doctores = data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar los doctores';
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

  eliminarDoctor(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este doctor?')) {
      this.doctorService.delete(id).subscribe({
        next: () => {
          this.doctores = this.doctores.filter(d => d.id !== id);
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          alert('Error al eliminar el doctor');
        }
      });
    }
  }
}