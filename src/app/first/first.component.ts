import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-first',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './first.component.html',
  styleUrl: './first.component.css'
})
export class FirstComponent {

  user= {

name: 'ahmed',
age: 22,
color: 'green'

}



name="tybo";
age=22;
imageUrl= 'https://nextage.com.br/blog/wp-content/uploads/2024/12/20241226130813-what-can-you-build-with-angular-uses-applications-for-businesses.jpg';
text = '';
change(){
this.name= "nnnon"
this.age=60;
}

display =true;
url= 'https://catalogue.automobile.tn/big/2025/08/47424.webp?t=1'







students =[

{



name: 'eeer',
age: 22
},


{ name: 'tt',
age: 18
},
{

name: 'rr',
age: 21

},
{name: 'ee',
age: 10
},
]


color = 'red'

}

