import React from 'react';
import { ClientData, RoutineState, Exercise } from '../types';

interface FichaRoutineProps {
  clientData: ClientData;
  routineState: RoutineState;
  onRemoveExercise: (dia: string, grupo: string, index: number) => void;
}

export const FichaRoutine = React.forwardRef<HTMLDivElement, FichaRoutineProps>(
  ({ clientData, routineState, onRemoveExercise }, ref) => {
    const renderCalentamiento = () => {
      if (!routineState['CALENTAMIENTO'] || routineState['CALENTAMIENTO'].length === 0) {
        return null;
      }

      return (
        <div className="day-section">
          <h3 className="day-title">CALENTAMIENTO</h3>
          <table className="routine-table">
            <thead>
              <tr className="col-header">
                <td style={{ textAlign: 'left' }}>EJERCICIOS</td>
                <td>S</td>
                <td>R</td>
                <td style={{ width: '30px' }}></td>
              </tr>
            </thead>
            <tbody>
              {routineState['CALENTAMIENTO'].map((ex: Exercise, index: number) => (
                <tr key={index}>
                  <td>{ex.ejercicio}</td>
                  <td>{ex.s}</td>
                  <td>{ex.r}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      className="delete-btn"
                      onClick={() => onRemoveExercise('CALENTAMIENTO', '', index)}
                      title="Eliminar"
                      type="button"
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    };

    const renderDays = () => {
      const dias = Object.keys(routineState).filter(key => key !== 'CALENTAMIENTO').sort();

      if (dias.length === 0) {
        return (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '50px' }}>
            Aún no se han agregado ejercicios a la rutina.
          </p>
        );
      }

      return dias.map(dia => {
        const diaData = routineState[dia] as Record<string, Exercise[]> | undefined;
        if (!diaData || typeof diaData !== 'object' || Array.isArray(diaData)) {
          return null;
        }

        return (
          <div key={dia} className="day-section">
            <h3 className="day-title">{dia}</h3>
            {Object.entries(diaData).map(([grupo, ejercicios]: [string, Exercise[]]) => {
              if (!Array.isArray(ejercicios)) return null;

              return (
                <table key={grupo} className="routine-table">
                  <thead>
                    <tr>
                      <td colSpan={4} className="muscle-header">
                        {grupo}
                      </td>
                    </tr>
                    <tr className="col-header">
                      <td style={{ textAlign: 'left' }}>EJERCICIOS</td>
                      <td>S</td>
                      <td>R</td>
                      <td style={{ width: '30px' }}></td>
                    </tr>
                  </thead>
                  <tbody>
                    {ejercicios.map((ex: Exercise, index: number) => (
                      <tr key={index}>
                        <td>{ex.ejercicio}</td>
                        <td>{ex.s}</td>
                        <td>{ex.r}</td>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            className="delete-btn"
                            onClick={() => onRemoveExercise(dia, grupo, index)}
                            title="Eliminar"
                            type="button"
                          >
                            X
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })}
          </div>
        );
      });
    };

    return (
      <div className="ficha-container" ref={ref} id="ficha">
        <div className="ficha-header">
          <div className="logo-area">
            <h1>
              BUNKER<br />
              <span>XTREME</span>
            </h1>
          </div>
          <div className="client-data-grid">
            <div className="data-item full-width">
              <strong>Nombre y Apellido:</strong> <span className="data-value">{clientData.nombre}</span>
            </div>
            <div className="data-item">
              <strong>Edad:</strong> <span className="data-value">{clientData.edad}</span>
            </div>
            <div className="data-item">
              <strong>Peso:</strong> <span className="data-value">{clientData.peso}</span>
            </div>
            <div className="data-item">
              <strong>Tipo de Ent.:</strong> <span className="data-value">{clientData.tipo}</span>
            </div>
            <div className="data-item">
              <strong>Fase de Ent.:</strong> <span className="data-value">{clientData.fase}</span>
            </div>
            <div className="data-item full-width">
              <strong>Duración del Prog.:</strong> <span className="data-value">{clientData.duracion}</span>
            </div>
          </div>
        </div>

        {clientData.observaciones && (
          <div className="observaciones-section">
            <h3 className="observaciones-title">OBSERVACIONES</h3>
            <p className="observaciones-text">{clientData.observaciones}</p>
          </div>
        )}

        <div id="calentamiento-container" style={{ marginTop: '20px' }}>
          {renderCalentamiento()}
        </div>
        <div id="schedule-container">
          {renderDays()}
        </div>
      </div>
    );
  }
);

FichaRoutine.displayName = 'FichaRoutine';
