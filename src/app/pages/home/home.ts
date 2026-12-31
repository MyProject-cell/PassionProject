import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  {
  readonly themes = [
    'BG3 GOAT des jeux',
    'Bioshock surcoté imo',
    'La La Land my beloved <3',
    'Hades sous-coté',
    'DBZ inoubliable :)',
    'Metroid coup de cœur',
    'Batman marry me pls !!!',
    'Meruem, grand monsieur !',
  ];
}
