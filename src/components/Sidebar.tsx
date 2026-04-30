import React from 'react';
import { ClientData } from '../types';
import { dbEjercicios } from '../db';

interface SidebarProps {
  clientData: ClientData;
  onClientDataChange: (field: string, value: string) => void;
  selectedMusclGroup: string;
  onMusclGroupChange: (value: string) => void;
  exercises: string[];
  selectedExercise: string;
  onExerciseChange: (value: string) => void;
  selectedDay: string;
  onDayChange: (value: string) => void;
  series: string;
  onSeriesChange: (value: string) => void;
  reps: string;
  onRepsChange: (value: string) => void;
  onAddExercise: () => void;
  onGeneratePDF: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  clientData,
  onClientDataChange,
  selectedMusclGroup,
  onMusclGroupChange,
  exercises,
  selectedExercise,
  onExerciseChange,
  selectedDay,
  onDayChange,
  series,
  onSeriesChange,
  reps,
  onRepsChange,
  onAddExercise,
  onGeneratePDF,
}) => {
  return (
    <aside className="sidebar">
      <h2>Datos del Cliente</h2>

      <div className="form-group">
        <label>Nombre y Apellido</label>
        <input
          type="text"
          placeholder="Ej. Juan Pérez"
          value={clientData.nombre}
          onChange={(e) => onClientDataChange('nombre', e.target.value)}
          autoComplete="name"
        />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Edad</label>
          <input
            type="number"
            placeholder="Ej. 25"
            value={clientData.edad}
            onChange={(e) => onClientDataChange('edad', e.target.value)}
            autoComplete="off"
            min="1"
          />
        </div>
        <div className="form-group" style={{ flex: 1 }}>
          <label>Peso</label>
          <input
            type="text"
            placeholder="Ej. 75 kg"
            value={clientData.peso}
            onChange={(e) => onClientDataChange('peso', e.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Tipo de Entrenam.</label>
        <input
          type="text"
          placeholder="Ej. Hipertrofia"
          value={clientData.tipo}
          onChange={(e) => onClientDataChange('tipo', e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="form-group">
        <label>Fase de Entrenam.</label>
        <input
          type="text"
          placeholder="Ej. Volumen"
          value={clientData.fase}
          onChange={(e) => onClientDataChange('fase', e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="form-group">
        <label>Duración Programa</label>
        <input
          type="text"
          placeholder="Ej. 4 Semanas"
          value={clientData.duracion}
          onChange={(e) => onClientDataChange('duracion', e.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="form-group">
        <label>Observaciones</label>
        <textarea
          placeholder="Ej. Evitar ejercicios de impacto, aumentar peso progresivamente..."
          value={clientData.observaciones}
          onChange={(e) => onClientDataChange('observaciones', e.target.value)}
          rows={4}
          style={{ resize: 'vertical' }}
        />
      </div>

      <h2 style={{ marginTop: '20px' }}>Constructor de Rutina</h2>

      <div className="form-group">
        <label>Día Asignado</label>
        <select value={selectedDay} onChange={(e) => onDayChange(e.target.value)}>
          {['Día 1', 'Día 2', 'Día 3', 'Día 4', 'Día 5', 'Día 6'].map(dia => (
            <option key={dia} value={dia}>{dia}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Grupo Muscular</label>
        <select value={selectedMusclGroup} onChange={(e) => onMusclGroupChange(e.target.value)}>
          {Object.keys(dbEjercicios).map(grupo => (
            <option key={grupo} value={grupo}>{grupo}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Ejercicio</label>
        <select value={selectedExercise} onChange={(e) => onExerciseChange(e.target.value)}>
          {exercises.map(ej => (
            <option key={ej} value={ej}>{ej}</option>
          ))}
        </select>
      </div>

      <label style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#555' }}>
        Parámetros (Solo números)
      </label>
      <div className="stats-grid">
        <div className="form-group">
          <label htmlFor="series-input" style={{ fontSize: '0.75rem' }}>Series (S)</label>
          <input
            id="series-input"
            type="number"
            placeholder="S"
            value={series}
            onChange={(e) => {
              const value = e.target.value;
              // Solo permite números positivos
              if (value === '' || (parseInt(value, 10) > 0 && !isNaN(parseInt(value, 10)))) {
                onSeriesChange(value);
              }
            }}
            min="1"
            step="1"
            autoComplete="off"
          />
        </div>
        <div className="form-group">
          <label htmlFor="reps-input" style={{ fontSize: '0.75rem' }}>Reps (R)</label>
          <input
            id="reps-input"
            type="number"
            placeholder="R"
            value={reps}
            onChange={(e) => {
              const value = e.target.value;
              // Solo permite números positivos
              if (value === '' || (parseInt(value, 10) > 0 && !isNaN(parseInt(value, 10)))) {
                onRepsChange(value);
              }
            }}
            min="1"
            step="1"
            autoComplete="off"
          />
        </div>
      </div>

      <button 
        className="btn" 
        onClick={onAddExercise} 
        type="button"
        title={!series || !reps ? 'Completa Series y Reps' : 'Agregar ejercicio a la rutina'}
      >
        Agregar a Rutina
      </button>
      <button 
        className="btn btn-print" 
        onClick={onGeneratePDF} 
        type="button"
        title={!clientData.nombre.trim() ? 'Completa el nombre del cliente' : 'Generar y descargar PDF'}
      >
        Imprimir Ficha
      </button>
    </aside>
  );
};
