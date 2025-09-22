import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  mostrar = false;
  mostrarModal = false;
  mensaje = '';
  mostrarBoton = false;

  textoCompleto = `Gracias por todos los momentos lindos que me has brindado, eres una persona muy importante en mi vida y no me imagino un futuro sin ti.
Eres una mujer luchadora que no se cansa jamás con tal de ver a su familia bien, gracias por elegirme para compartir una vida a tu lado.
Espero tener la dicha de recarnar infinitas veces en mi mismo, porque pese a que he hecho varias cosas mal, mi mayor logro es poder tenerte a mi lado
como mi compañera, mi amiga, mi confidente, mi esposa hermosa.

Te prometo que en cada una mejoraría más para poderte dar la vida que tú te mereces, solamente cosas maravillosas y felicidad infinita.
Pese a la distancia quise demostrarte que no te van a faltar las flores amarillas mi vida. Pude pedir a alguien que te comprara, pero amor, sinceramente quiero
que sea algo realizado de mí, para ti, desde el corazón. Espero que te guste mi vida y que cada vez que desees puedas verlas, porque son flores que jamás se
marchitarán, así como nuestro amor que jamás acabará mi Reina.

Porque al final puedes cerrar el navegador y listo, o apagar el teléfono y ya, pero en el infinito de la web va a seguir la página funcionando,
así será nuestro amor mi vida. Por más problemas que tengamos, así estemos a kilómetros de distancia, el amor va a seguir ahí, mi Reina, no se acabará.

Quiero que sea así mi Johannita. Perdóname que no te lo pude hacer mejor, mi Reina, esta semana ha estado complicada. Te amo muchísimo y siempre lo haré, mi vida.
Si quieres puedo poner tus canciones favoritas, solo me lo dices y te lo hago mi amor.`;

  textoMostrado = '';
  textoCompletado = false;

  @ViewChild('typingContainer') typingContainer!: ElementRef<HTMLDivElement>;

  mostrarRamo() {
    this.mostrar = true;

    const audio = new Audio('assets/audio/musica.mp3');
    audio.play().catch(() => console.log('No se pudo reproducir música automáticamente'));

    const texto = 'Tú eres la razón de mi sonrisa cada día 💛';
    let i = 0;
    const interval = setInterval(() => {
      this.mensaje += texto[i];
      i++;
      if (i === texto.length) {
        clearInterval(interval);
        this.mostrarBoton = true;
      }
    }, 70);
  }

  abrirModal() {
    this.mostrarModal = true;
    this.textoMostrado = '';
    this.textoCompletado = false;
    setTimeout(() => this.iniciarMaquinaDeEscribir(), 100);
  }

  iniciarMaquinaDeEscribir() {
    let i = 0;
    const intervalo = setInterval(() => {
      this.textoMostrado += this.textoCompleto[i];
      i++;
      if (this.typingContainer) {
        this.typingContainer.nativeElement.scrollTop = this.typingContainer.nativeElement.scrollHeight;
      }
      if (i >= this.textoCompleto.length) {
        clearInterval(intervalo);
        this.textoCompletado = true;
      }
    }, 30);
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}
