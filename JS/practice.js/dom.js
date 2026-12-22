function Palindrome(n) {
    let number= document.getElementById("number").value;
    n= Number(number);
    let rev = 0;
    let original = n;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    if (original === rev) {
        document.getElementById("result").innerHTML=
        "This is palindrome num";
    } else {
        document.getElementById("result").innerHTML=
        "This in not palindrome num";
    }
}


