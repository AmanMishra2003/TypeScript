// interface -> main goal object structure dena
interface chai{
    flavor: string
    price: number
    milk?: boolean
}

const masala: chai = {
    flavor: "masala",    price: 10
}

interface Shop{
    readonly id: number
    name: string
}

const s: Shop = {
    id:1, name: "Chai Corner"
}

//interface object ka structure banata hai uske ander data kabhi nahi dalta hai
interface DiscountCalculator{
    (price: number): number
}
const apply50: DiscountCalculator = (price: number) => price * 0.5


interface TeaMachine{
    start():void
    stop():void
}
const machine: TeaMachine = {
    start: ()=>console.log("Machine started"),
    stop: ()=>console.log("Machine stopped") 
}

//index Signature -> object ke ander unknown keys ho sakte hai
interface ChaiRatings{
    [flavor: string]: number
}

//same name multiple inferface -> merge ho jata hai
interface Chai{
    milk: boolean
}

const ginger: chai = {
    flavor: "ginger", price: 15, milk: true
}   

interface A{

}
interface B{

}
interface C extends A, B{

}

//-----------------
//Generic Types
// Template 
function wrapInArray<T>(item: T): T[]{
    return [item]
}

function pair<A, B>(a: A, b: B): [A, B]{
    return [a, b]
}
const p1 = pair("Hello", 10)

//generic interface
interface Pair<A, B>{
    first: A
    second: B
}

const p: Pair<string, number> = {
    first: "Hello", second: 10
}

//API form state
interface ApiPromise<T>{
    status:number,
    data:T
}
const res: ApiPromise<{flavor: string}> = {
    status: 200,
    data: {flavor: "masala"}
}