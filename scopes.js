/*reverse*/
let num = 123;
let copy = num;
let reverse = 0;

while(num > 0){
    let lastdigit = num%10;
    reverse = reverse *10 + lastdigit;
    num = Math.floor(num/10);

}
console.log(reverse);

/*reverse number using function calling*/
function ReverseNum (num){
    let reverse = 0;
    while(num > 0){
        let lastdigit = num%10;
        reverse = reverse *10 + lastdigit;
        num = Math.floor(num/10);

    }
    return reverse;
    
}
console.log(ReverseNum(123));

/*prime number*/
let num2 = 13;
let prime = 0;
for(let i=1; i<=num2; i++){
    if (num2 % i === 0){
        prime++;
    }
}
if(prime === 2){
    console.log("It is a prime number");
}
else{
    console.log("It is not a prime number");
}
/*prime num using function calling*/
function isPrime (num){
    let count =0;
    for(let i=0; i<=num; i++){
        if(num%1===0){
            count++;
        }
        
    }
    return count;
}
isPrime(13);
/*Emrip num*/

// Function to check prime number
function isPrime(num) {
    let count = 0;

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            count++;
        }
    }

    return count === 2;
}

// Function to reverse number
function reverseNum(num) {
    let rev = 0;

    while (num > 0) {
        let rem = num % 10;
        rev = rev * 10 + rem;
        num = Math.floor(num / 10);
    }

    return rev;
}

// Function to check Emirp number
function Emirp(num) {
    let rev = reverseNum(num);

    if (isPrime(num) && isPrime(rev) && num !== rev) {
        console.log("It is an Emirp number");
    } else {
        console.log("It is not an Emirp number");
    }
}

// Function calling
Emirp(13);
Emirp(17);
Emirp(23);
Emirp(11);


/*
task 3 Number systems 
1. Armstrong num
2. spy
3. neon */