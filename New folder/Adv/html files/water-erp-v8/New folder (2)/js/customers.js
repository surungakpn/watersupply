function add(e){
e.preventDefault();

data.push({
name:name.value,
address:address.value,
bill:Number(bill.value),
status:status.value
});

save();
render();
}

function render(){

let table=document.getElementById("table");
table.innerHTML="";

data.forEach((c,i)=>{

table.innerHTML+=`
<tr>
<td>${c.name}</td>
<td>${c.address}</td>
<td>${c.bill}</td>
<td>${c.status}</td>
</tr>
`;

});

}

render();