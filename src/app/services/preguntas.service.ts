import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

export interface Pregunta {
  id: number;
  texto: string;
  categoria: string;
  dificultad: string;
  fechaCreacion: Date;
}

@Injectable({
  providedIn: 'root'
})
export class PreguntasService {
  private preguntas = signal<Pregunta[]>([
    {
      id: 1,
      texto: '¿Cuál es la capital de Francia?',
      categoria: 'Geografía',
      dificultad: 'Fácil',
      fechaCreacion: new Date('2024-01-15')
    },
    {
      id: 2,
      texto: '¿Cuánto es 25 × 4?',
      categoria: 'Matemáticas',
      dificultad: 'Fácil',
      fechaCreacion: new Date('2024-02-10')
    },
    {
      id: 3,
      texto: '¿Qué significa HTML?',
      categoria: 'Informática',
      dificultad: 'Medio',
      fechaCreacion: new Date('2024-03-20')
    }
  ]);

  constructor() {}

  obtenerPreguntas() {
    return this.preguntas.asReadonly();
  }

  obtenerPreguntaPorId(id: number): Pregunta | undefined {
    return this.preguntas().find(p => p.id === id);
  }

  crearPregunta(nuevaPregunta: Omit<Pregunta, 'id'>): Pregunta {
    const id = Math.max(...this.preguntas().map(p => p.id), 0) + 1;
    const pregunta: Pregunta = { ...nuevaPregunta, id };
    this.preguntas.set([...this.preguntas(), pregunta]);
    return pregunta;
  }

  actualizarPregunta(id: number, datosActualizados: Partial<Pregunta>): boolean {
    const preguntas = this.preguntas();
    const indice = preguntas.findIndex(p => p.id === id);
    
    if (indice === -1) return false;
    
    const preguntaActualizada = { ...preguntas[indice], ...datosActualizados };
    preguntas[indice] = preguntaActualizada;
    this.preguntas.set([...preguntas]);
    return true;
  }

  eliminarPregunta(id: number): boolean {
    const preguntasActuales = this.preguntas();
    const nuevasPreguntas = preguntasActuales.filter(p => p.id !== id);
    
    if (nuevasPreguntas.length === preguntasActuales.length) {
      return false;
    }
    
    this.preguntas.set(nuevasPreguntas);
    return true;
  }
}
