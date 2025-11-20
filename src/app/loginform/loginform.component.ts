import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loginform',
  templateUrl: './loginform.component.html',
  styleUrls: ['./loginform.component.css']
})
export class LoginformComponent {
userdata:any={
  username:"",
  password:""
}


constructor(private ranguu:Router){

}

login(){
if(this.userdata.username ==="admin" && this.userdata.password === "123"){
  this.ranguu.navigate(['home'])
}else{
  alert("something went wrong")
}
  
}


}

