console.log("started");
setTimeout(()=>{
    console.log("inside timeout")
},3000);
var a=()=>{
    console.log("inside a");
}
a();
console.log("ended");