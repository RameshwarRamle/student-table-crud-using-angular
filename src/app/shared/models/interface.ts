interface IRating {
    rate: number;
    count: number;
}

export interface IProduct {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: IRating;
}

export interface Itodo{
    todoitem:string;
    todoid:string;
}


export interface Istudent{
    fname:string;
    lname:string;
    email:string;
    contact:number;
    id:string;
}
