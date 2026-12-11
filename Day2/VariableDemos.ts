// varaiable is a container which hold some data
// var, let ,const

// syntax  keyword variablename : data type(optional) = value
// example - var student : string = "Sriradha"

// example - var student = "Sriradha"

// console.log(student)

// var vs let vs const

/*
    1) scope
    2) Declaration/value Assignment
    3) Re-declaration
    4) Re-initallization/Re-assignment
    5) Hoisting
    */

    // scope -Accessible area (Functional scope(var) & Block scope(let, const))

   /* function varScope()

    {
        if(true)
        {
            var msg ="Sriradha"
            // console.log(msg)
        }
        // console.log(msg)

    }
    
    varScope()  */

    // Example 2- let and const (Block scope)

    /* function blockScope()

    {
        if(true)
        {
            let msg ="Sriradha"
            const msg1 ="Sriradha"
            // console.log(msg)
            // console.log(msg1)
        }
        // console.log(msg) // cannot access
        // console.log(msg1) //cannot access 

    }
    blockScope() */

//   Declaration/value Assignment

// Example 1:
/*var x        // Declarisation
console.log(x)  // undefined
x=20           // initallization
console.log(x)   // 20
*/

// Example2 :
/*
let x ;
console.log(x); //undefined
x =25;
console.log(x);
*/

// Example 3:
// const x // incorrect
// const x =26  //correct
// console.log(x)

//  Re-declaration    
// var re-declaration is allowed but For let and const re-declaration is not allowed.  

// Example 1:

// var x ="Sriji"
// var x ="Shyamaju"
// console.log(x)

// Example 2

// let x = "Sriji"
// let x = "Shayamaju"  // re-declaration not allowed
// console.log(x)

// Example3:

// const x = "Sriji"
// const x ="Shayamaju"  // re-decalartion is not allowed
// console.log(x)


// Re-initallization/Re-assignment

// Example 1:

// var x = 30
// var x = 40  // allowed
// console.log(x)

// Example 2:

// let x = 30
// // let x = 40   //not allowed
// console.log(x)


// const x = 30
// // const x = 40   //not allowed
// console.log(x)

// Hoisting

// Example 1:

// console.log(x) // undefined
// var x = 20
// console.log(x)

// console.log(x) // ReferenceError: Cannot access 'x' before initialization
// let x = 20
// console.log(x)

console.log(x) // ReferenceError: Cannot access 'x' before initialization
const x = 20
console.log(x)



    