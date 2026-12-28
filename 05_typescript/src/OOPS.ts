// class Chai{
//     flavour: string;
//     price: number;

//     constructor(flavour: string, price: number){
//         this.flavour = flavour;
//         this.price = price;
//     }
// }

// const masalaChai = new Chai("Ginger", 20);

class Chai{
    public flavor:string = "masala";
    private secretIngredient:string = "ginger";

    reveal(){
        return this.secretIngredient;
    }

    protected shopName = "Chai Corner";
}

class Wallet{
    #balance:number = 1000; //private field

    getBalance(){
        return this.#balance;
    }
}

const w = new Wallet();
console.log(w.getBalance());

class Cup{
    readonly capacity: number = 250;//only assignable in constructor

    constructor(capacity: number){
        this.capacity = capacity;
    }
}
const cup = new Cup(300);
console.log(cup.capacity);

//control gates -> getter and setter
class ModernChai{
    private _sugar = 2

    get sugar(){
        return this._sugar;
    }

    set sugar(value:number){
        if(value > 5)throw new Error("Too much sugar");
        this._sugar = value;
    }
}

const c = new ModernChai();
c.sugar = 4;

class EkChai{
    static shopName = "Ek Chai Corner";

    constructor(public flavor:string, public price:number){

    }
}
console.log(EkChai.shopName);

abstract class Drink{
    abstract make(): void;
}
class MyChai extends Drink{
    make(): void {
        console.log("Making chai");
    }
}