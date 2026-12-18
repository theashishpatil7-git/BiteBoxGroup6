/*function primeNumberFormArray(arr){

    for(let i = 0; i<arr.lenght; i++){
         let element = arr[i];
         let primeValue = 0;
         for(let j = 1; i<=element; j++){
         if(element % j === 0){
         primeValue++;
       }
    }
    if (primeValue === 2){
        console.log(element);
    }
    
    }
 }
 let array = [13,17,23,29,31,44,62,78,52];
 primeNumberFormArray( array);

/*tasks
take 1 20 integers array and find below things from that array
1 count of odd num
2 count of even num
3 count of emirp num
4 count of positive num
5 count of negative num
6 print the sum of entire array
7 print the multiplication of array only if 0 is not present*/


function OddandEven(arr) {
    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];

        if (num % 2 === 0) {
            console.log(num + " is Even Number");
        } else {
            console.log(num + " is Odd Number");
        }
    }
}
let array = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
OddandEven(array);


