function login(){

let u=user.value;
let p=pass.value;

if(u=="admin" && p=="1234"){
window.location.href="dashboard.html";
}else{
alert("Wrong Login");
}

}