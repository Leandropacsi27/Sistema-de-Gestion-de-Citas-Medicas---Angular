import { Paciente } from './paciente';
import { Doctor } from './doctor';

export interface Cita {
  id?: number;
  fechaHora: string;
  motivo: string;
  paciente: Paciente;
  doctor: Doctor;
}