import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  @Input()
  game_cover:string ="../../../assets/img/The_Last_of_Us_capa.png";
  @Input()
  game_platform:string ="";
  @Input()
  game_discount:string ="";
  @Input()
  game_title:string ="";
  @Input()
  game_price:string ="";
  @Input()
  game_price_discount:string ="";
}
