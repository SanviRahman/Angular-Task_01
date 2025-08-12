import { Component } from '@angular/core';
import { DataService } from 'src/app/services/data.service';


@Component({
  selector: 'app-comp1',
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css']
})
export class Comp1Component {
  htmlString = '';

  constructor(private dataService: DataService) { }

  ngOnInit() {
    const data = this.dataService.getData();
    this.htmlString = this.generateHTML(data[0], 0);
  }

  generateHTML(node: any, level: number): string {
    const indent = '  '.repeat(level);

    if (node.name === 'label') {
      return `${indent}<label>${node.text}</label>\n`;
    }

    if (node.name === 'div') {
      const childrenHTML = (node.child ?? [])
        .map((child: any) => this.generateHTML(child, level + 1))
        .join('');
      return `${indent}<div>\n${childrenHTML}${indent}</div>\n`;
    }

    return '';
  }
}
