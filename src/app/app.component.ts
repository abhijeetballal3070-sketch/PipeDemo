import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmpdataComponent } from './empdata/empdata.component';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { MypipePipe } from './mypipe.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,EmpdataComponent,CommonModule,TitleCasePipe,MypipePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pipedemo';
}
