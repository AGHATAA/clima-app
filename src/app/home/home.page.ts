import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  cidade = '';

  estados: { [chave: string]: string } = {
    'ac': 'Rio Branco',
    'al': 'Maceió',
    'am': 'Manaus',
    'ap': 'Macapá',
    'ba': 'Salvador',
    'ce': 'Fortaleza',
    'df': 'Brasília',
    'es': 'Vitória',
    'go': 'Goiânia',
    'ma': 'São Luís',
    'mg': 'Belo Horizonte',
    'ms': 'Campo Grande',
    'mt': 'Cuiabá',
    'pa': 'Belém',
    'pb': 'João Pessoa',
    'pe': 'Recife',
    'pi': 'Teresina',
    'pr': 'Curitiba',
    'rj': 'Rio de Janeiro',
    'rn': 'Natal',
    'ro': 'Porto Velho',
    'rr': 'Boa Vista',
    'rs': 'Porto Alegre',
    'sc': 'Florianópolis',
    'se': 'Aracaju',
    'sp': 'São Paulo',
    'to': 'Palmas'
  };

  constructor(private router: Router) {}

  PesquisaDeClima() {
    const entrada = this.cidade.trim().toLowerCase();

    // Se for uma sigla de estado (ex: "sp"), converte para nome da capital
    const cidadeFinal = this.estados[entrada] || this.capitalize(entrada);

    this.router.navigate(['/detalhes', cidadeFinal]);
  }

  capitalize(text: string): string {
    return text
      .toLowerCase()
      .split(' ')
      .map(p => p.charAt(0).toUpperCase() + p.slice(1))
      .join(' ');
  }
}
