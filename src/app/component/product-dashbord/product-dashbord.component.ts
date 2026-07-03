import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Iprodu } from 'src/app/model/product';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-dashbord',
  templateUrl: './product-dashbord.component.html',
  styleUrls: ['./product-dashbord.component.scss']
})
export class ProductDashbordComponent implements OnInit {

  productarry:Array<Iprodu> = []
  constructor(
    private _produservice:ProductService,
    private _router:Router
  ) { }

  ngOnInit(): void {
   this.fetchprodata()
  }

  // fetchprodata(){
  //    this._produservice.fetchproductdata()
  //   .subscribe({
  //     next:data=>{
  //       this.productarry=data

  //       if(
  //         this.productarry.length > 0 && this._router.url=== '/product'
  //       ){
  //         this._router.navigate([
  //           '/product',
  //           this.productarry[0].id
  //         ])
  //       }
  //     },error:err=>{
  //       console.log(err);
        
  //     }
  //   })
  // }

  fetchprodata() {
  this._produservice.fetchproductdata()
    .subscribe({
      next: data => {

        this.productarry = data;

        if (this.productarry.length > 0) {

          this._router.navigate([
            '/product',
            this.productarry[0].id
          ]);

        }

      },
      error: err => {
        console.log(err);
      }
    });
}

}
