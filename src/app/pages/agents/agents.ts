import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-agents',
  templateUrl: './agents.html',
  styleUrls: ['./agents.css'],
  imports: [CommonModule]
})
export class Agents {

  openIndex: number | null = null;

  toggle(index: number): void {
    this.openIndex = this.openIndex === index ? null : index;
  }
}
