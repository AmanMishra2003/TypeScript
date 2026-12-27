function getChai(kind: string | number){
    //narrowing the type of kind using typeof operator
    if(typeof kind === 'string'){
        return `making ${kind} chai`;
    }
    return  `chai order ${kind}`;
}

function serveChai(msg ?: string){ //? denotes msg is optional
    //check truthy value of msg
    if(msg){
        return `serving ${msg}`;
    }
    return 'serving chai';
}

//type guardrails are using typeof or instanceof operators to narrow down the type of a variable.

class KuladhChai{
    serve(){
        return 'serving kuladh chai';
    }
}

class CuttingChai{
    serve(){
        return 'serving Cutting chai';
    }
}

function serve(chai:KuladhChai | CuttingChai){
    //narrowing the type of chai using instanceof operator
    if(chai instanceof KuladhChai){
        return chai.serve();
    }
    return chai.serve();
}

//typescript allow us to make our own type guardrails using user-defined type guard functions. A user-defined type guard function is a function that returns a boolean value and has a type predicate as its return type.
//customize type
type chaiOrder = {
    type: string
    suger: number
}

function isChaiOrder(chai: any): chai is chaiOrder{
    return (chai as chaiOrder).type !== undefined && (chai as chaiOrder).suger !== undefined;
}

function serveChaiOrder(chai: chaiOrder | string){
    //narrowing the type of chai using user-defined type guard function
    if(isChaiOrder(chai)){
        return `serving ${chai.type} with ${chai.suger} suger`;
    }
    return `serving ${chai}`;
}