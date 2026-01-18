export interface signUp{
    name:string,
    email:string,
    password:string
}
export interface login{
    email:string,
    password:string
}   
export interface product{
    name: string,
    color:string,
    description:string,
    price:number,
    category:string,
    url:string,
    id:string
}