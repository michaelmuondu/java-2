// Replace element
document.getElementById("black").innerHTML = "Mikes powerfit gym";
// add button interaction
document.getElementById("joinBtn").onclick = function(){

    document.getElementById("welcomeMessage").textContent =
    "Welcome to PowerFit Gym!";
}
document.getElementById("submitBtn").onclick = function(){

    let username =
    document.getElementById("username").value;

    alert("Welcome " + username);

}