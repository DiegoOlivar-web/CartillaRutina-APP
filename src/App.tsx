import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { FichaRoutine } from './components/FichaRoutine';
import { generateAndSavePDF } from './utils/pdfGenerator';
import { dbEjercicios, getEjerciciosPorGrupo } from './db';
import { ClientData, RoutineState } from './types';


const App: React.FC<object> = () => {
  const fichaRef = useRef<HTMLDivElement>(null);

  const [clientData, setClientData] = useState<ClientData>({
    nombre: '',
    edad: '',
    peso: '',
    tipo: '',
    fase: '',
    duracion: '',
    observaciones: ''
  });

  const [selectedDay, setSelectedDay] = useState<string>('Día 1');
  const [selectedMusclGroup, setSelectedMusclGroup] = useState<string>('CALENTAMIENTO');
  const [selectedExercise, setSelectedExercise] = useState<string>('');
  const [series, setSeries] = useState<string>('');
  const [reps, setReps] = useState<string>('');

  const [routineState, setRoutineState] = useState<RoutineState>({});

  // Cargar ejercicios cuando cambia el grupo muscular
  const exercises = getEjerciciosPorGrupo(selectedMusclGroup);
  useEffect(() => {
    if (exercises.length > 0 && !exercises.includes(selectedExercise)) {
      setSelectedExercise(exercises[0]);
    }
  }, [selectedMusclGroup, exercises, selectedExercise]);

  const handleClientDataChange = (field: string, value: string) => {
    setClientData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddExercise = () => {
    // Validar que series y reps sean números válidos
    const seriesNum = parseInt(series, 10);
    const repsNum = parseInt(reps, 10);

    if (!series || !reps || isNaN(seriesNum) || isNaN(repsNum) || seriesNum < 1 || repsNum < 1) {
      alert('Por favor, ingresa Series (S) y Repeticiones (R) como números válidos (mínimo 1).');
      return;
    }

    if (!selectedExercise) {
      alert('Por favor, selecciona un ejercicio.');
      return;
    }

    const newExercise = {
      ejercicio: selectedExercise,
      s: seriesNum.toString(),
      r: repsNum.toString()
    };

    if (selectedMusclGroup === 'CALENTAMIENTO') {
      setRoutineState(prev => ({
        ...prev,
        CALENTAMIENTO: [...(prev.CALENTAMIENTO || []), newExercise]
      }));
    } else {
      setRoutineState(prev => ({
        ...prev,
        [selectedDay]: {
          ...(prev[selectedDay] || {}),
          [selectedMusclGroup]: [
            ...(prev[selectedDay]?.[selectedMusclGroup] || []),
            newExercise
          ]
        }
      }));
    }

    setSeries('');
    setReps('');
  };

  const handleRemoveExercise = (dia: string, grupo: string, index: number) => {
    setRoutineState(prev => {
      const newState = { ...prev };

      if (dia === 'CALENTAMIENTO') {
        const updatedCalentamiento = [...(newState.CALENTAMIENTO || [])];
        updatedCalentamiento.splice(index, 1);
        if (updatedCalentamiento.length === 0) {
          delete newState.CALENTAMIENTO;
        } else {
          newState.CALENTAMIENTO = updatedCalentamiento;
        }
      } else {
        const dayRoutine = { ...newState[dia] };
        const muscleExercises = [...(dayRoutine[grupo] || [])];
        muscleExercises.splice(index, 1);

        if (muscleExercises.length === 0) {
          delete dayRoutine[grupo];
        } else {
          dayRoutine[grupo] = muscleExercises;
        }

        if (Object.keys(dayRoutine).length === 0) {
          delete newState[dia];
        } else {
          newState[dia] = dayRoutine;
        }
      }

      return newState;
    });
  };

  const handleGeneratePDF = async () => {
    // Validar que al menos haya datos mínimos del cliente
    if (!clientData.nombre.trim()) {
      alert('Por favor, ingresa el nombre del cliente.');
      return;
    }

    if (!fichaRef.current) {
      alert('Error: No se pudo acceder a la ficha. Intenta de nuevo.');
      return;
    }

    try {
      await generateAndSavePDF(clientData, routineState, fichaRef.current);
      alert('PDF generado y compartido exitosamente');
    } catch (error) {
      console.error('Error al generar PDF:', error);
      alert('Error al generar el PDF. Intenta de nuevo.');
    }
  };

  return (
    <div className="container">
      <Sidebar
        clientData={clientData}
        onClientDataChange={handleClientDataChange}
        selectedMusclGroup={selectedMusclGroup}
        onMusclGroupChange={setSelectedMusclGroup}
        exercises={exercises}
        selectedExercise={selectedExercise}
        onExerciseChange={setSelectedExercise}
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
        series={series}
        onSeriesChange={setSeries}
        reps={reps}
        onRepsChange={setReps}
        onAddExercise={handleAddExercise}
        onGeneratePDF={handleGeneratePDF}
      />

      <main className="main-content">
        <FichaRoutine
          ref={fichaRef}
          clientData={clientData}
          routineState={routineState}
          onRemoveExercise={handleRemoveExercise}
        />
      </main>
    </div>
  );
};

export default App;
