var name="dhanu";
var age="18";
 var object= {
    firstname:"dhanu",
    age:18,
    lastname:"uma"
 }; //object creating
 object.city="cbe"; // adding properties to object using dot
 console.log(object); //accessing prop method 1
 console.log(object["age"]);//accessing prop method 2
 let fname = object.firstname; // through single line variable assigning
 let{firstname: fname,city:place, college:col="skct",age: a=18} = object; //destructuring object; also default values can be given
 console.log(fname);//access through assigned variable
 let{firstname,city}= object; //destructuring object without variable name 
 console.log(firstname);
 console.log(object.firstname);

//common function

 let name1={
    fname:"dhanu",
    lname:"shree" };//obj create
let name2={
        fname:"nidesh",
        lname:"waran"};
 function printfullname(){
    console.log(this.fname+" "this.lname);
 }                                   //outside obj func, this keyword indicates the object
 printfullname.call(name1);          //calling func using call func & passing obj as arguement
 printfullname.call(name2);

 function printfullname(city){
    console.log(this.fname+" "this.lname+" "city);
 }                                   //outside obj func, this keyword indicates the object
 printfullname.call(name1,"cbe");          //calling func using call func & passing obj as arguement
 printfullname.call(name2,"chennai");   //incase the function has arguement,call must be 1st obj followed by arguement(ie) local var

 //apply func
 printfullname.apply(name1,[cbe]);          
 printfullname.apply(name2,[chennai]); 
 //to avoid confusion btw arguement and obj passed we use apply arg is passed in[] while in call arg is passed withing"".

 //blind func
 //function call statement is copied to var so that wn we can call func whenever v need
 let printname=printfullname.bind(name1,"cbe");
 console.log(printname);
 printname();
