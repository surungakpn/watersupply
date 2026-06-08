function update(){
    document.getElementById("total").innerText = data.length;

    document.getElementById("paid").innerText = 
        data.filter(c => c.status == "Paid").length;

    document.getElementById("unpaid").innerText = 
        data.filter(c => c.status == "Unpaid").length;

    document.getElementById("revenue").innerText = 
        data.reduce((a, b) => a + (Number(b.bill) || 0), 0);
}

// Page load huda metrics update garne
update();