import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-total',
  imports: [CommonModule],
  templateUrl: './total.html',
  styleUrl: './total.css',
})
export class Total  implements OnChanges {
 @Input() characters: any[] = [];

  speciesCount: any = {};
  typeCount: any = {};

  ngOnChanges() {
    this.speciesCount = {};
    this.typeCount = {};

    this.characters.forEach(c => {
      this.speciesCount[c.species] = (this.speciesCount[c.species] || 0) + 1;
      this.typeCount[c.type || 'N/A'] = (this.typeCount[c.type || 'N/A'] || 0) + 1;
    });
  }
}
