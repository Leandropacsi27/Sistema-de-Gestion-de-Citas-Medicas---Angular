import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PacienteListarComponent } from './components/paciente-listar/paciente-listar.component';
import { PacienteFormComponent } from './components/paciente-form/paciente-form.component';
import { DoctorListarComponent } from './components/doctor-listar/doctor-listar.component';
import { DoctorFormComponent } from './components/doctor-form/doctor-form.component';
import { CitaListarComponent } from './components/cita-listar/cita-listar.component';
import { CitaFormComponent } from './components/cita-form/cita-form.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'pacientes', component: PacienteListarComponent },
  { path: 'pacientes/nuevo', component: PacienteFormComponent },
  { path: 'pacientes/editar/:id', component: PacienteFormComponent },
  { path: 'doctores', component: DoctorListarComponent },
  { path: 'doctores/nuevo', component: DoctorFormComponent },
  { path: 'doctores/editar/:id', component: DoctorFormComponent },
  { path: 'citas', component: CitaListarComponent },
  { path: 'citas/nueva', component: CitaFormComponent },
  { path: 'citas/editar/:id', component: CitaFormComponent },
  { path: '**', redirectTo: '' }
];