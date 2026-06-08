// LocalStorage bat data tanne natra khali array rakhne
let data = JSON.parse(localStorage.getItem("erp_customers")) || [];

function save() {
    localStorage.setItem("erp_customers", JSON.stringify(data));
}