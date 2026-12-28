// const chai = {
//     name:'Masala Chai',
//     price: 20,
//     isHot: true
// }

//by default ts infer karta hai type

// {
//     name:string
//     price:number
//     isHot:boolean
// }

let tea:{
    name:string,
    price:number,
    isHot:boolean
} 
tea = {
    name:'Masala Chai',
    price: 20,
    isHot: true
}

type Tea = {
    name:string,
    price:number,
    ingredients:string[]
}

const adrakChai: Tea = {
    name:'Adrak Chai',
    price: 25,
    ingredients:['tea leaves','milk','sugar','ginger']
}

// Duck typing
type Cup = {size:string}
let smallCup:Cup = {size:"200ml"}
let bigCup = { size:"500ml", color:"red"}
smallCup = bigCup; //this is allowed because bigCup has all the properties of Cup type. This is called duck typing. If it looks like a duck and quacks like a duck, then it is a duck.

//type seperation Code clarity
type Item = {
    name: string, quantity:number
}
type Address = {
    street:string, pin:number
}
type Order = {
    id : string;
    items : Item[];
    address : Address;
}

//intresting fact
type Chai = {
    name:string;
    price:number;
    isHot:boolean;
}

const updateChai = (updates: Partial<Chai>) =>{
    console.log("updating chai with", updates);
}

updateChai({price:30}); //this is allowed because we have used Partial type which makes all properties of Chai type optional. Therefore, we can pass only the properties that we want to update.

type ChaiOrder = {
    name?:string;
    quantity?:number;
}

const placeOrder = (order: Required<ChaiOrder>) =>{
    console.log("placing order for", order);
}

placeOrder({name:'Masala Chai', quantity:2}); //this is allowed because we have used Required type which makes all properties of ChaiOrder type required. Therefore, we have to pass all properties of ChaiOrder type.   

type ChaiName = {
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[];
}

type BasicChaiInfo = Pick<ChaiName, 'name' | 'price'>; //this will create a new type with only name and price properties of ChaiName type.

const chaiInfo: BasicChaiInfo = {
    name : 'Lemon Tea',
    price: 30
}

//we can also remove properties from a type using Omit type
type ChaiWithoutIngredients = Omit<ChaiName, 'ingredients'>; //this will create a new type with all properties of ChaiName type except ingredients property.

const chaiWithoutIngredients: ChaiWithoutIngredients = {
    name : 'Lemon Tea',
    price: 30,
    isHot: true
}