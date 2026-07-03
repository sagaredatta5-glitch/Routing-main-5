

export interface Iprodu{
     id: string;
    title: string;
    imgUrl: string;
    content: string;
}

export interface Ires<T>{
    msg:string,
    data:T
}