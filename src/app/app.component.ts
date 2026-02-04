import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FirstComponent } from './first/first.component';
import {FormsModule} from'@angular/forms';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FirstComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'firstapplication';
user ="taib";
age=30;

}
