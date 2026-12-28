const chaiFlavour: string[] = ["mocha", "jasmine", "jest", "cucumber"];
const chaiPrice: number[] = [10, 20, 30, 40];

const rating: Array<number> = [1, 2, 3, 4, 5];

type Chai = {
    name: string;
    price:number;
}

const menu: Chai[] = [
    {
        name:"masala chai",
        price: 10   
    },
    {
        name:"ginger chai",
        price: 20       
    }
]

//readonly array -> can be defined but cannot be modified
const cities: readonly string[] = ["delhi", "jaipur"]
//cities.push("mumbai") //error //-> Error: Property 'push' does not exist on type 'readonly string[]'.

// multi dimensional array
const table: number[][] = [
    [1, 2, 3], 
    [4, 5, 6] 
]

// typle 
let chaiTuple:[string, number] = ["masala chai", 10];
// chaiTuple[0] = 10; // invalid -> Error: Type 'number' is not assignable to type 'string'.

// readonly tuple
const location:readonly [number, number] = [28.6139, 77.2090];
const chaiItem:[name:string, price:number] = ["masala chai", 10]; //another way to write tuple

//enum
enum CupSize{
    SMALL = 10,
    MEDIUM, 
    LARGE
}

const size = CupSize.SMALL;
enum Status{
    PENDING = "PENDING",
    IN_PROGRESS = "IN_PROGRESS", //we can define value inside enum itself 
    COMPLETED = "COMPLETED"
}

//if we define any one of the value inside enum, then we have to define all the values inside enum itself. Otherwise it will give automatically assign a value.(an incrementer value) 

enum status{
    PENDING = 1,
    IN_PROGRESS, //2
    COMPLETED //3   
}

function makeChai(size:CupSize):void{
    console.log(`Making a ${size} chai`);
}

makeChai(CupSize.MEDIUM);

const enum Sugars{
    LOW = 1,
    MEDIUM,
    HIGH
}
const s = Sugars.HIGH

let t: [string, number] = ["masala chai", 10];
t.push("extra sugar"); //valid -> we can push new value to tuple but we cannot access it.