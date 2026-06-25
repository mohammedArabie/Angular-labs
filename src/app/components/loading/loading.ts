import { Component } from '@angular/core';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [NgStyle],
  templateUrl: './loading.html',
  styleUrl: './loading.css',
})
export class LoadingComponent {}
