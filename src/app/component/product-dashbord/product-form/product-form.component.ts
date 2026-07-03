import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iprodu } from 'src/app/model/product';
import { ProductService } from 'src/app/service/product.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

productform!:FormGroup
isineditMode:boolean=false
prductId!:string
  constructor(
    private _productservice:ProductService,
    private _snackbar:SnackbarService,
    private _router:Router,
    private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.creatproductform()
    this.patchproductdata()
  }

  creatproductform(){
this.productform = new FormGroup({
  title:new FormControl(null,(Validators.required)),
  imgUrl:new FormControl(null,(Validators.required)),
  content:new FormControl(null,(Validators.required))

})
  }


  patchproductdata(){
this._routes.params.subscribe(parmes=>{
  this.prductId=parmes['id']
})
if(this.prductId){
  this.isineditMode=true
  this._productservice.getproductById(this.prductId)
  .subscribe({
    next:res=>{
      this.productform.patchValue(res)
    },error:err=>{
      console.log(err);
      
    }
  })
}
  }

  onsubmit(){
    if(this.productform.invalid){
      this.productform.markAllAsTouched()
    }else{
      let productobj:Iprodu = {
        ...this.productform.value,
        id:Date.now().toString()
      }
   this._productservice.Addnewproduct(productobj)
   .subscribe({
    next:res=>{
      this._snackbar.opensnackbar(res.msg)
      this.productform.reset()
      this._router.navigate(['/product',productobj.id])
    },error:err=>{
      console.log(err);
      
    }
   })
    }
  }

  onupdate(){
    if(this.productform.invalid){
      this.productform.markAllAsTouched()
    }else{
      let updatedobj:Iprodu = {
        ...this.productform.value,
        id:this.prductId
      }
      this._productservice.updateproduct(updatedobj)
      .subscribe({
        next:res=>{
          this._snackbar.opensnackbar(res.msg)
          this.isineditMode=false
          this.productform.reset()
          this._router.navigate(['/product',updatedobj.id])
        }
      })
    }
  }

}
