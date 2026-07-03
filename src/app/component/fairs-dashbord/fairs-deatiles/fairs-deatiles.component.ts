import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Ifairs } from 'src/app/model/fairs';
import { FairsService } from 'src/app/service/fairs.service';

@Component({
  selector: 'app-fairs-deatiles',
  templateUrl: './fairs-deatiles.component.html',
  styleUrls: ['./fairs-deatiles.component.scss']
})
export class FairsDeatilesComponent implements OnInit {

  fairsId!:string
  fairobj!:Ifairs

  constructor(
    private __fairsservice:FairsService,
    private _routes:ActivatedRoute,
    private _router:Router
  ) { }

  ngOnInit(): void {
    
    this._routes.params.subscribe((param:Params)=>{
  this.fairsId = param['id']
  if(this.fairsId){
    this.__fairsservice.getfairsById(this.fairsId)
    .subscribe({
      next:res=>{
        console.log(res);
        
        this.fairobj=res
        
        
      }
    })
  }
})
  }

 

}
