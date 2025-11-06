// import react  from react;

// console.log(process.env.NODE_ENV)
// function userMgmt(){
// var data :string[] | undefined = [];
// const addName= (name:string,data): void => data.push(name); return true;
// const getName=  (index:number, data): string=> return data[index];

// }

// userMgmt().addName("suresh");
// userMgmt().addName("mahesh");
// userMgmt().getName(1);

let id:number = 5;
let company:string = "Acme Corp";
let isPublished: boolean = true;

let ids: number [] = [1,2,3,4,5]
let x:any = "deepak";
let xArry:any[] = ['deepak', 0.5, true]

const concatenateValues = (a: string ,b:string ) => {
    return a+b;
}

console.log(concatenateValues("Hello ", "world"))
// console.log(concatenateValues(5, 10))

// interfaces
interface UserMgmt {
    id:number;
    name:string;
    age?: number
}
const user :UserMgmt ={
    "id": 1,
    'name': "deepak",
    "age": 23
};
// enum

// union & intersection

//optional

// any unkown and never

