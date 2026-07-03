import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iprodu } from 'src/app/model/product';
import { ProductService } from 'src/app/service/product.service';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { GetconfirmationComponent } from '../../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  productId!:string
  productobj!:Iprodu

  constructor(
    private _productservice:ProductService,
    private _routes:ActivatedRoute,
    private _snackbar:SnackbarService,
    private _router:Router,
    private _matdilog:MatDialog
  ) { }

  ngOnInit(): void {
    this.getproductdata()
  }

  getproductdata(){
this._routes.params.subscribe(parmes=>{
  this.productId =parmes['id']
  if(this.productId){
  this._productservice.getproductById(this.productId)
  .subscribe({
    next:res=>{
      this.productobj=res
    },error:err=>{
      console.log(err);
      
    }
  })
}
})

  }
// getproductdata() {
//   this._routes.params.subscribe(params => {
//     this.productId = params['id'];
//     if (this.productId) {
//       this._productservice.getproductById(this.productId)
//         .subscribe({
//           next: (res) => {
//             this.productobj = res;
//           },
//           error: (err) => {
//             console.log(err);
//           }
//         });
//     }
//   });

// }

  onremove(){
let configm = new MatDialogConfig()
configm.width='400px',
configm.data=`Are You Sure Remove Data!!!`,
configm.disableClose=true

let matdil = this._matdilog.open(GetconfirmationComponent,configm)
matdil.afterClosed().subscribe(conform=>{
  if(conform){
this._productservice.onremoveproduct(this.productId)
    .subscribe({
      next:res=>{
        this._snackbar.opensnackbar(res.msg)
        this._router.navigate(['product'])
      }
    })
  }
})
    
  }

}
