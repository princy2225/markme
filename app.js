// LOGIN PROTECTION
if(localStorage.getItem("login") !== "true"){
    window.location.href = "login.html";
}

// LOGOUT
function logout(){
    localStorage.removeItem("login");
    window.location.href = "login.html";
}