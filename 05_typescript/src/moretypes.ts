let response : any = "42";

//forcefull type assertion
let numericLength:number = (response as string).length; 

type Book = {
    name: string
}

let bookString = '{"name":"The Great Gatsby"}';

//parsing the string to object
let bookObject = JSON.parse(bookString) as Book; //type assertion

console.log(bookObject.name); //The Great Gatsby //-> if i had not used type assertion here, it would have thrown an error because the type of bookObject would have been any and it would not have known that it has a name property.

const inputElement = document.querySelector('input') as HTMLInputElement; //type assertion

try{

}catch(error){
    if( error instanceof Error){
        console.log(error.message); //error.message is available because we have narrowed down the type of error to Error using instanceof operator
    }
    console.log(error); //error is of type unknown here because we have not narrowed down the type of error yet
}

//never datatype is used to represent the type of values that never occur. For example, a function that always throws an error or a function that never returns a value has a return type of never.

// type Role = 'admin' | 'user' ;
type Role = 'admin' | 'user' | 'superadmin' ;
function redirectBasedOnRole(role: Role):void{
    if(role === 'admin'){   
        console.log('redirecting to admin dashboard');
    }else if(role === 'user'){
        console.log('redirecting to user dashboard');
    }
    role; //this line will never be reached because all possible values of role have been handled above. Therefore, the type of role here is never.
}

function neverReturns():never{
    while(true){
        
    }
}