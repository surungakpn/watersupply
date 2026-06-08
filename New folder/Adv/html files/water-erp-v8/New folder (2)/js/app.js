let data = JSON.parse(localStorage.getItem("erp_final")) || [];

function save(){
localStorage.setItem("erp_final",JSON.stringify(data));
}