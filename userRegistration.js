function saveUser(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPass = document.getElementById("confirmPassword").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let dob = document.getElementById("dob").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("mob").value;

    if(password === confirmPass){
        let user = {
            userName: name,
            userEmail: email,
            userPassword: password,
            userAge: age,
            userGender: gender,
            userDob: dob,
            userAddress: address,
            userPhone: mob,

        }
        localStorage.setItem("user",JSON.stringify(user));
        alert("user registered successfully..")
    }

}

function loginUser(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
       
    let localStorageUserString = localStorage.getItem("user");
    let localStorageUser = JSON.parse(localStorageUserString);

    if(eamil === localStorageUser.userEmail && password === localStorageUser.userPassword){
        alert("Login Successfully");
        localStorage.setItem("loggedIn",true);
        
        

    }else{
        alert("Invalid Credentials");
    }
}