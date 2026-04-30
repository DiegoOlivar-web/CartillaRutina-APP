export interface ClientData {
  nombre: string;
  edad: string;
  peso: string;
  tipo: string;
  fase: string;
  duracion: string;
  observaciones: string;
}

export interface Exercise {
  ejercicio: string;
  s: string;
  r: string;
}

export interface DayRoutine {
  [muscleGroup: string]: Exercise[];
}

export interface RoutineState {
  CALENTAMIENTO?: Exercise[];
  [day: string]: any;
}
