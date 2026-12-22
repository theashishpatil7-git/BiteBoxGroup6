function Swapping (a, b){
let temp =a;
b=a;
a=temp;

console.log(a);
console.log(b);


}


function largestSecnum (a,b,c){
    if(a > b&& a>c){
        if(b>c){
            return b;
        }else {
            return c;
        }
    }else if(b > a&& b>c){
        if(a>c){
            return a;
        }else {
            return c;
        }
    }else{
        if(a>b){
            return a;
        }else{
            return b;
        }
    }
}
console.log(largestSecnum(23,20,21));