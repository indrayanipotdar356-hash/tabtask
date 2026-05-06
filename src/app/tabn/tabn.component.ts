import { Component, OnInit } from '@angular/core';
import { Itab } from '../model/tab';

@Component({
  selector: 'app-tabn',
  templateUrl: './tabn.component.html',
  styleUrls: ['./tabn.component.scss']
})
export class TabnComponent implements OnInit {
tabsArr: Array<Itab>=[

  {
    title: 'Angular14',
    framework: 'angular14',
    tabcontent: `<strong>Angular14</strong> Lorem Ipsum has been the industry standard dummy text ever since the 1500s...`
  },
  {
    title: 'HTML',
    framework: 'html',
    tabcontent: `<strong>HTML</strong> Lorem Ipsum has been the industry standard dummy text ever since the 1500s...`
  },
  {
    title: 'CSS',
    framework: 'css',
    tabcontent: `<strong>CSS</strong> Lorem Ipsum has been the industry standard dummy text ever since the 1500s...`
  },
  {
    title: 'JavaScript',
    framework: 'javascript',
    tabcontent: `<strong>JavaScript</strong> Lorem Ipsum has been the industry standard dummy text ever since the 1500s...`
  }
]
selectedskills : string = 'angular14'
  constructor() { }

  ngOnInit(): void {
  }

    ontabchange(skill:string){
      this.selectedskills = skill
    }

}
