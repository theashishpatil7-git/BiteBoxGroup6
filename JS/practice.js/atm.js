let userName = "Ashish";
let userAccountNUmber = "1234567";
let userPincode = "2205";
let balance = 10000;
let exit = true;

 
let pin = prompt("Enter ypur PIN");
    if(userPincode === pin){
        while(exit){
            let userChoice = prompt(
                "1.Diposite \n2.Withdraw \n3.View Balance \n4.Change Pin Code \n5.Exit"
            );
            switch(userChoice){
                case "1":
                    let amount = Number(prompt("Enter Amount: "));
                    balance = balance + amount;
                    break;
                case "2":
                        let amountwithdraw = Number(prompt("Enter Amount:"));
                        if(amountwithdraw <= balance){
                            balance = balance - amountwithdraw;
                            alert("You successfully withdraw amount"+amountwithdraw);
                            alert("Your current balance is"+balance);
                            alert("Efficient Funds....!")
                        
                        }
                        break;
                 case "3":
                            alert( "your balance is:"+balance);
                            break;
                case "4":
                    let currentPincode = prompt ("Enter your current pin code:");
                    if(currentPincode === userPincode){
                        let newPin = prompt("Enter new pin code");
                        userPincode = newPin;
                    }
                    break;
                    
                case "5":
                        exit = false;
                        break;
                        default:
                            alert("Enter correct choice");
            }
        }
        
        } 
