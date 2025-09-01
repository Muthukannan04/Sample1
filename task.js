// 1.str="aeroplane"    --count of vowels
// 2.create one class (movie), add two properties in constructor (title and rating). create two methods and pass three movies in the object
// 3.fizz=3, buzz=5 and fizzbuzz= divisible by both 


// 1.str="aeroplane"    --count of vowels

let str="aeroplane";
let count=0;
for(let i=0;i<str.length;i++){
    if(str[i]=="a" || str[i]=="e" || str[i]=="i" || str[i]=="o" || str[i]=="u"){
        count++;
    }
}
console.log(count);

let arr="Aeroplane"
let countt=0;
let vowels=['a','e','i','o','u'];
for(let i=0;i<arr.length;i++){
    for(let j=0;j<vowels.length;j++){
        if(arr[i].toLowerCase()===vowels[j]){
            countt++;
        }
    }
}
console.log(countt);



// 2.create one class (movie), add two properties in constructor (title and rating). create two methods and pass three movies in the object

class Movie{
    constructor(title,rating){
        this.title=title;
        this.rating=rating;
    }
    tit(){
        console.log(`The Movie title is ${this.title}`)
    }
    rat(){
        console.log(`The ${this.title} rating is ${this.rating}`)
    }
}

let movie1=new Movie("Leo",10);
let movie2=new Movie("Singam",8);
let movie3=new Movie("Retro",6);

movie1.tit();
movie1.rat();

movie2.tit();
movie2.rat();

movie2.tit();
movie2.rat();


// 3.fizz=3, buzz=5 and fizzbuzz= divisible by both 

let num=[42,30,18,5,99]

for(let i=0;i<num.length;i++){
    if(num[i]%3==0 && num[i]%5==0){
        console.log(`FizzBuzz`);
    }
    else if(num[i]%3==0){
        console.log(`Fizz`);
    }
    else if(num[i]%5==0){
        console.log(`Buzz`);
    }
    else{
        console.log(`Not Divisible by this Number`);
    }
}

