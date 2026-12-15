const samplename = "Bryan";
const samplePassword = "secret123";
let attempts = 3;
 
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
 
    if (user == samplename && pass == samplePassword) {
        document.getElementById("message").innerHTML = "Success!";
    }
    else {
        attempts--;
        document.getElementById("message").innerHTML = "Invalid credential";
        document.getElementById("tries").innerHTML = "Attempts left: " + attempts;
 
        if (attempts == 0) {
            document.getElementById("btn").disabled = true;
        }
    }
}