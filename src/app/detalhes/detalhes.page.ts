import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { ActivatedRoute } from '@angular/router'; // ⬅️ IMPORTANTE!




@Component({
  selector: 'app-detalhes',
  standalone: true,
  imports: [CommonModule, IonicModule, HttpClientModule,NgIf],
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss']
})
export class DetalhesPage implements OnInit {

  weather: any = null;
  private apiKey = '121e25534d3c3c4de5b72f2ab8c40a0f';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient,private route: ActivatedRoute ) {}

  ngOnInit() {
    const cidade = this.route.snapshot.paramMap.get('cidade');
    console.log('Cidade recebida:', cidade); // 👈 isso deve aparecer no console
  
    if (cidade) {
      this.buscarClima(cidade);
    } else {
      console.warn('Cidade não informada!');
    }
  }
  

  buscarClima(cidade: string) {
    this.http.get(`${this.apiUrl}?q=${cidade}&appid=${this.apiKey}&units=metric&lang=pt_br`)
      .subscribe(
        (data) => {
          this.weather = data;
          this.criarGraficoClimaAtual();
          this.criarGraficoUmidade();
          this.aplicarEstiloDeFundo(this.weather.weather[0].main.toLowerCase());
        },
        (error) => {
          console.error('Erro ao buscar clima:', error);
        }
      );
  }

  criarGraficoClimaAtual() {
    const ctx = document.getElementById('graficoClimaAtual') as HTMLCanvasElement;
    if (!ctx) return;

    const dados = {
      labels: ['Temperatura', 'Sensação Térmica', 'Mínima', 'Máxima'],
      datasets: [{
        label: 'Clima Atual (°C)',
        data: [
          this.weather.main.temp,
          this.weather.main.feels_like,
          this.weather.main.temp_min,
          this.weather.main.temp_max
        ],
        backgroundColor: ['#42a5f5', '#66bb6a', '#ffa726', '#ef5350']
      }]
    };

    new Chart(ctx, {
      type: 'bar',
      data: dados,
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  criarGraficoUmidade() {
    const ctx = document.getElementById('graficoUmidade') as HTMLCanvasElement;
    if (!ctx) return;

    const umidade = this.weather.main.humidity;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Umidade (%)', 'Restante do Ar (%)'],
        datasets: [{
          label: 'Umidade',
          data: [umidade, 100 - umidade],
          backgroundColor: ['#29b6f6', '#cfd8dc']
        }]
      },
      options: { responsive: true }
    });
  }

  aplicarEstiloDeFundo(condicao: string) {
    console.log('Condição do tempo:', condicao);
    const body = document.body;
    body.classList.remove('clima-sol', 'clima-chuva', 'clima-nublado');

    switch (condicao) {
      case 'clear':
        body.classList.add('clima-sol');
        break;
      case 'rain':
        body.classList.add('clima-chuva');
        break;
      case 'clouds':
        body.classList.add('clima-nublado');
        break;
      default:
        body.classList.add('clima-nublado');
        break;
    }
  }

 
 
  
 
  
  

}
