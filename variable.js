const customerid = 9919126243
let email = "rahul2003maurya@gmail.com"
var password = "12345" // it is a global variable does not have block scope
/*
please does not use var because it is globle variblee and it does not have block scope n fonctional scope
use let and const because they have block scope and functional scope
use const for constant value which will not change
use let for variable value which will change
use camel case for variable name like customerId, firstName, lastName etc.
use meaningful variable name like customerId, firstName, lastName etc.
use underscore for variable name like customer_id, first_name, last_name etc.
*/
cityname = "kanpur" // it will not give error because var value can be changed default it is a global variable
//customerid = " 12345678" // it will give error because const value cannot be changed
console.log(customerid)
email = "rm7398@gmail.com" // it will not give error because let value can be changed
password = "67890" // it will not give error because var value can be changed
console.log(email)
console.log(password)
console.log(cityname)
console.table([customerid,email,password,cityname]) // iit will print in table format
console.table({customerid,email,password,cityname}) // it will print in object format

let salary // it will not give error because let value can be declared without value SO IT CAN GIVE UNDEFINE VALUE
console.log(salary) // it will print undefined because salary is not defined