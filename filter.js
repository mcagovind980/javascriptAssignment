// Filter Even Numbers
let a=[1,2,3,4,5,6,7];
let n=a.filter((item)=>
{
    
    if(item%2==0)
        
        {
// console.log(item); 
return item;

        }
    
    
})

console.log(n);

// Filter Odd Numbers
let  numbers = [11, 14, 17, 20, 23, 26];
let n1=numbers.filter((item)=>
{
    
    if(item%2!=0)
        
        {
// console.log(item); 
return item;
       }
    
    
})

console.log(n1);
// Filter Numbers Greater Than 50
let numbers1 = [20, 55, 40, 70, 90, 10];
let n2=numbers1.filter((item)=>
{
    
    if(item>=5)
        
        {
// console.log(item); 
return item;
       }
})
console.log(n2);
// Filter Strings with Length Greater Than 5
let name=["Raj","Kunal","Aman","Prabhjot","Rohit"]
let k=name.filter((item)=>
{
if(item.length>5){
    return item;
}


})
console.log(k);
// Assignment on map()
// PART 1 → Normal Array Questions (10)
// Add 5 to Every Element
let umbers = [10, 20, 30, 40, 50];
let k1=umbers.map((item)=>
{

return item +"5"


}
)
console.log(k1);
// Convert All Strings to Uppercase
let fruits=["apple","banana","mango","orange"]
let f=fruits.map((item)=>

{
    return item.toUpperCase();
}
)
console.log(f);

// Multiply Every Number by 2

let nums = [2, 4, 6, 8];
let w=nums.map((item)=>
{
    return item*2;
})
console.log(w);

// Find Square of Each Number
let numbe = [1, 2, 3, 4, 5];
let q=numbe.map((item)=>{
    return item*item;
})
console.log(q);

// Add &quot;Mr.&quot; Before Each Name
let na=["rahul","Amit","karan"];
let p=na.map((item)=>
{
    return "mr"+item
})
console.log(p);
// Convert Numbers into Strings
let mbers = [100, 200, 300];
let p1=mbers.map((item)=>
{
    return item.toString()
}

)
console.log(p1);

// Question 7
// Find Cube of Each Number
let bers = [1, 2, 3, 4];
let p2=bers.map((item)=>
{
    return item*item*item
}
)
console.log(p2);
// 8
// Add Index Value with Each Element
let rs = [10, 20, 30, 40];
let ki=rs.map((item,index)=>{
    return item +" " +index
}
)
console.log(ki);

// Extract All Student Names

let students2 = [
{name:"Rahul", marks: 80},
{name: "Amit", marks: 90},
{name:"Karan", marks: 70}
];

let k3=students2.map((item)=>
{
return item.name+" "+item.marks;
})
console.log(k3);


// Question 12
// Extract All Prices

let products = [
{name: "Laptop", price: 50000},
{name:"Mobile", price: 20000},
{name:"Tablet", price: 15000}
];

let k4=products.map((item)=>
{
return item.price
})
console.log(k4);
// Question 13
// Add 10 Bonus Marks to Every Student

// console.log(k51);

let students5=[
 {name:"Raj", marks: 60},
 {name:"Aman", marks: 70},
 {name:"Vikas", marks: 80}
 ];
 let k5=students5.map((item)=>
 {
    // if(item.marks>70)
 return item.marks+10
 }
 )
console.log(k5);




// Question 14
// Convert Product Names into Uppercase
let products8 = [
{name: "laptop"},
{name: "mobile"},
{name: "watch"}
];

let o=products8.map((item)=>
{
    return item.name.toUpperCase()
}
)
console.log();

// Question 15
// Add GST to Product Prices

let pr= [
{name: "TV", price: 20000},
{name: "AC", price: 30000},

{name: "Fridge",price: 25000}
];
let p12=pr.map((item)=>
{
let o=(item.price*18)/100
return item.price+o
})
console.log(p12);

// Question 17
// Extract Mobile Brands
// Array
let mobiles = [
{brand: "Samsung", price: 30000},
{brand: "Apple", price: 80000},
{brand: "OnePlus", price: 40000}
];

let op=mobiles.map((item)=>
{
    return item.brand
})
console.log(op);

// Question 18
// Double Employee Salary
// Array
let employees = [
{name:"Raj", salary: 20000},
{name: "Amit", salary: 30000},
{name: "Karan", salary: 40000}
];
let ka=employees.map((item)=>
{
    return item.salary * item.salary

})
    console.log(ka);


// Question 19
// Add Status in Every Object
// Array
let students90 = [

{name: "Raj", marks: 80},
{name:"Aman", marks: 45},
{name:"Kunal", marks: 90}
];
let sa=students90.map((item)=>
{
    if(item.marks>=80 && item.marks<=90)
    {
    return {...item, status: "A"};
    }
    else if(item.marks >=80 && item.marks < 90)
    {
    return {...item, status: "B"};
    }
    else if(item.marks>=45 && item.marks < 80)
    {
    return {...item, status: "Fail"};
    }
}
)
console.log(sa);




// Question 20
// Create Discounted Prices Array
// Array
let products45 = [
{name: "Shoes", price: 2000},
{name: "Bag", price: 1500},
{name: "Watch", price: 3000}
];
let dis=products45.map((item)=>
{
    let o=(item.price*10)/100;
    return item.price-o
})
console.log(dis);