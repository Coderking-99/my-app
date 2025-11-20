import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
course:any = [
  "ai/ml",
  "coms",
  "fullstack",
  "ecs",
  "backend"
]

isvalidcourse:boolean = true

  constructor() { }

  ngOnInit(): void {
  }

  clicktohide(){
    this.isvalidcourse = false
  }
  clicktounhide(){
    this.isvalidcourse = true
  }
}
