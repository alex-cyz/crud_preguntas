import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PreguntasService, Pregunta } from '../services/preguntas.service';

@Component({
  selector: 'app-preguntas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './preguntas.html',
  styleUrl: './preguntas.css',
})
export class Preguntas implements OnInit {
  preguntas: Pregunta[] = [];
  mostrarFormulario = false;
  editando = false;
  preguntaSeleccionada: Pregunta | null = null;

  formulario = {
    texto: '',
    categoria: '',
    dificultad: 'Fácil'
  };

  categorias = ['Geografía', 'Matemáticas', 'Informática', 'Historia', 'Ciencias'];
  dificultades = ['Fácil', 'Medio', 'Difícil'];

  constructor(private preguntasService: PreguntasService) {}

  ngOnInit() {
    this.cargarPreguntas();
  }

  cargarPreguntas() {
    this.preguntas = this.preguntasService.obtenerPreguntas()();
  }

  abrirFormulario() {
    this.mostrarFormulario = true;
    this.editando = false;
    this.preguntaSeleccionada = null;
    this.limpiarFormulario();
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.formulario = {
      texto: '',
      categoria: '',
      dificultad: 'Fácil'
    };
  }

  guardarPregunta() {
    if (!this.formulario.texto || !this.formulario.categoria) {
      alert('Por favor completa todos los campos');
      return;
    }

    if (this.editando && this.preguntaSeleccionada) {
      this.preguntasService.actualizarPregunta(this.preguntaSeleccionada.id, {
        texto: this.formulario.texto,
        categoria: this.formulario.categoria,
        dificultad: this.formulario.dificultad
      });
    } else {
      this.preguntasService.crearPregunta({
        texto: this.formulario.texto,
        categoria: this.formulario.categoria,
        dificultad: this.formulario.dificultad,
        fechaCreacion: new Date()
      });
    }

    this.cargarPreguntas();
    this.cerrarFormulario();
  }

  editarPregunta(pregunta: Pregunta) {
    this.editando = true;
    this.preguntaSeleccionada = pregunta;
    this.formulario = {
      texto: pregunta.texto,
      categoria: pregunta.categoria,
      dificultad: pregunta.dificultad
    };
    this.mostrarFormulario = true;
  }

  eliminarPregunta(id: number) {
    if (confirm('¿Está seguro de que desea eliminar esta pregunta?')) {
      this.preguntasService.eliminarPregunta(id);
      this.cargarPreguntas();
    }
  }
}
