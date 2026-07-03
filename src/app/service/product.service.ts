import { Injectable } from '@angular/core';
import { Iprodu, Ires } from '../model/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productsArr:Array<Iprodu> = [
  {
    id: 'C101',
    title: 'BMW M4 Competition',
    imgUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500',
    content: 'A luxury sports coupe with a twin-turbo engine. Delivers exceptional performance and premium comfort.'
  },
  {
    id: 'C102',
    title: 'Mercedes-Benz AMG GT',
    imgUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500',
    content: 'A high-performance luxury sports car with elegant styling. Offers impressive speed and advanced technology.'
  },
  {
    id: 'C103',
    title: 'Audi R8',
    imgUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500',
    content: 'A premium supercar powered by a V10 engine. Known for its sharp handling and aggressive design.'
  },
  {
    id: 'C104',
    title: 'Lamborghini Huracan',
    imgUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=500',
    content: 'An iconic Italian supercar with stunning looks. Built for extreme speed and thrilling performance.'
  },
  {
    id: 'C105',
    title: 'Porsche 911 Turbo S',
    imgUrl: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=500',
    content: 'A world-famous sports car with incredible acceleration. Combines luxury, comfort, and outstanding performance.'
  },
  {
    id: 'C106',
    title: 'Ford Mustang GT',
    imgUrl: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500',
    content: 'A legendary American muscle car with a powerful V8 engine. Perfect blend of classic design and modern technology.'
  }
];
  constructor() { }


  fetchproductdata():Observable<Iprodu[]>{
    return of(this.productsArr)
  }


  getproductById(pid:string):Observable<Iprodu>{
    let productId = this.productsArr.find(p=>p.id===pid)!
    return of(productId)
  }

  Addnewproduct(newpro:Iprodu):Observable<Ires<Iprodu>>{
this.productsArr.push(newpro)
return of({
  msg:`${newpro.title} Product Added Successfully!!!`,
  data:newpro
})
  }

  updateproduct(uprod:Iprodu):Observable<Ires<Iprodu>>{
    let getindex = this.productsArr.findIndex(p=>p.id===uprod.id)
    this.productsArr[getindex]=uprod
    return of({
      msg:`Product ${uprod.title} Updated Successfully!!!`,
      data:uprod
    })
  }

  onremoveproduct(rprod:string){
    let getindex = this.productsArr.findIndex(p=>p.id===rprod)
    let rprods = this.productsArr.splice(getindex,1)
    return of ({
      msg:`Product ${rprods[0].id} Removed Successfully!!!`,
      data:rprods[0]
    })
  }

}
