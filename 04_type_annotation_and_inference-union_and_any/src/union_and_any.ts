
//UNIONS
let subs : number | string; //union type
subs = 10; //valid
subs = '1M'; //valid

//subs = true; //invalid -> Error: Type 'boolean' is not assignable to type 'string | number'.

let apiRequestStatus : 'success' | 'failure' | 'pending'; //union type with string literals
apiRequestStatus = 'success'; //valid
apiRequestStatus = 'failure'; //valid
apiRequestStatus = 'pending'; //valid

//apiRequestStatus = 'error'; //invalid -> Error: Type '"error"' is not assignable to type '"success" | "failure" | "pending"'.

let orders:number[] = [10, 20, 30, 40, 50]; //type inference -> number[]
let currentOrder: number | undefined;

for(let order of orders){
    if(order === 30){
        currentOrder = order; 
        break;
    }
}

console.log(currentOrder);

//avoid any as much as possible
