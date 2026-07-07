export function fact(a){
    let pr=1;
    for(let p=1;p<=a;p++){
        pr*=p;
    }
    return pr;
};
export let student={
    name:"iqra",
    age:20,
    regNo:236913349
};
import {fact,student} from "./impExpex.js";
console.log(fact(5));
for(let key in student){
    console.log(key,":",student[key]);
}