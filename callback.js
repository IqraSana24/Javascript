function hello(name,callback){
    console.log("Hello!!"+ name);
    callback();
}
function argfunc(age){
    console.log("Bye!!!"+ age);
}
hello("iqra",argfunc);