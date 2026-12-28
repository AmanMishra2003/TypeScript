type user = {
    name:string
}

//class can implment an interface using implements keyword.
//A class can implement an interface or Object type.
//A class cannot implement a primitive type or literal type.
class User implements user{
    name ='John Doe'
}

// type chaiType = 'kuladh' | 'cutting' | 'masala';
// A class can only implement an object type or intersection of object types with statically known members.ts

//this will work fine
type chaiType = {
    type: 'kuladh' | 'cutting' | 'masala'
}
class Chai implements chaiType{
    type: 'kuladh' | 'cutting' | 'masala' = 'kuladh'
}

//interface will work fine as well
interface chaiTypeInterface{
    type: 'kuladh' | 'cutting' | 'masala'
}
class ChaiInterface implements chaiTypeInterface{
    type: 'kuladh' | 'cutting' | 'masala' = 'kuladh'
}


//even if you create a type with two object as union
//Error: A class can only implement an object type or intersection of object types with statically known members.
// type responseType = {ok: 'true'} | {ok: 'false'}
// class Response implements responseType{
//     ok: 'true' | 'false' = 'true'
// }

type BaseChai = {teaLeaves: number}
type extra ={masala: boolean}

type masalaChai = BaseChai & extra //intersection of two object types

const chai : masalaChai = {
    teaLeaves: 10,
    masala: true
}

type admin = {
    username : string;
    age?: number;
}
let admin1 : admin = {
    username: 'admin',
    age: 30
}
let admin2 : admin = {
    username:'admin'
}
console.log(admin1.age); //30
console.log(admin2.username);//admin
console.log(admin2.age);

type Config = {
    readonly host:string,
    port: number
}

let cfg: Config = {
    host : "masterji",
    port: 8080
}


