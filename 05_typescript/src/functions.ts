function makeChai(type:string,  cups:number):string {
    return `I like ${type} chai. I want ${cups} cups of chai.`;
}

makeChai("masala", 2);

function getChaiPrize():number{
    return 25;
}

function makeOrder(order:string){
    if(!order) return null
    return order
}

 
//logger function
//no return type
function logChai():void{
    console.log("Chai is ready to serve!");
}

//both optional and default parameter are written at the end of the parameter list
// ---
//optional parameter
// function orderChai(type?:string){
// }

//default parameter
function orderChai(type: string = "Masala"):string{
    return "I want to order " + type + " chai.";
}
