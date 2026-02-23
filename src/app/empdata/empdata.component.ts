import { CommonModule, DatePipe, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { MypipePipe } from '../mypipe.pipe';

@Component({
  selector: 'app-empdata',
  standalone: true,
  imports: [DatePipe, TitleCasePipe, CommonModule, MypipePipe],
  templateUrl: './empdata.component.html',
  styleUrl: './empdata.component.css'
})
export class EmpdataComponent {
  employee =
    [
      {
        id: 1,
        name: "Abhi",
        DOJ: "12 sep 2025",
        salary: "45000",
        gender: "Male",
        suffix: "Director"
      },
      {

        id: 2,
        name: "ganesh",
        DOJ: "12 jan 2025",
        salary: "25000",
        gender: "Male",
        suffix: "Sr"
      },


      {

        id: 3,
        name: "Anup",
        DOJ: "10 oct 2024",
        salary: "4000",
        gender: "Male",
         suffix:"Jr"
      },


      {

        id: 4,
        name: "dipti",
        DOJ: "10 may 2025",
        salary: "30000",
        gender: "Female",
         suffix:"Sr"
      },

      {

        id: 5,
        name: "pooJa",
        DOJ: "10 aug 2024",
        salary: "30000",
        gender: "Female",
         suffix:"Sr"
      },

      {

        id: 6,
        name: "Divya",
        DOJ: "10 June 2024",
        salary: "30000",
        gender: "Female",
         suffix:"Sr"
      },







    ]

}
