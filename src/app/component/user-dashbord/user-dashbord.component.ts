import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Iuser } from 'src/app/model/user';
import { UserService } from 'src/app/service/user.service';

@Component({
  selector: 'app-user-dashbord',
  templateUrl: './user-dashbord.component.html',
  styleUrls: ['./user-dashbord.component.scss']
})
export class UserDashbordComponent implements OnInit {


  usersarry:Array<Iuser> = []
  constructor(
    private _userservice:UserService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this.fetchusers()
  }

  fetchusers(){
    this._userservice.fetchuserdata()
    .subscribe({
      next:data=>{
        this.usersarry=data
        this._router.navigate(['user',this.usersarry[0].userId])

      }
    })

  }

}
