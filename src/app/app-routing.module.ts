import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HomeDashbordComponent } from "./component/home-dashbord/home-dashbord.component";
import { UserDashbordComponent } from "./component/user-dashbord/user-dashbord.component";
import { ProductDashbordComponent } from "./component/product-dashbord/product-dashbord.component";
import { FairsDashbordComponent } from "./component/fairs-dashbord/fairs-dashbord.component";
import { ProductFormComponent } from "./component/product-dashbord/product-form/product-form.component";
import { ProductComponent } from "./component/product-dashbord/product/product.component";
import { UserFormComponent } from "./component/user-dashbord/user-form/user-form.component";
import { UserComponent } from "./component/user-dashbord/user/user.component";
import { FairsDeatilesComponent } from "./component/fairs-dashbord/fairs-deatiles/fairs-deatiles.component";




const router:Routes = [
{
    path:'home',
    component:HomeDashbordComponent
},
{
    path:'',
    redirectTo:'home',
    pathMatch:'full'
},
{
    path:'user',
    component:UserDashbordComponent,
    children:[
        {
         path:'adduser',
         component:UserFormComponent
      },
      {
         path:':id',
         component:UserComponent
      },
      {
         path:':id/edit',
         component:UserFormComponent
      }
    ]
},
{
    path:'product',
    component:ProductDashbordComponent,
    children : [
        {
    path:'addproduct',
    component:ProductFormComponent
},
{
    path:':id',
    component:ProductComponent
},
{
    path:':id/edit',
    component:ProductFormComponent
},
    ]
},

{
    path:'fairs',
    component:FairsDashbordComponent,
    children :[
            {
                path:':id',
                component:FairsDeatilesComponent
            }
        ]
}
]


@NgModule({
imports:[RouterModule.forRoot(router)],
exports:[RouterModule]
})

export class Approutingmodule{

}