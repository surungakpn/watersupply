function add(e){
    e.preventDefault();

    let nameInput = document.getElementById("name");
    let addressInput = document.getElementById("address");
    let billInput = document.getElementById("bill");
    let statusInput = document.getElementById("status");

    data.push({
        name: nameInput.value,
        address: addressInput.value,
        bill: Number(billInput.value),
        status: statusInput.value
    });

    save();
    render(data);

    // Form clear garna ko lagi
    nameInput.value = "";
    addressInput.value = "";
    billInput.value = "";
}

function render(dataset){
    let table = document.getElementById("table");
    table.innerHTML = "";

    dataset.forEach((c)=>{
        table.innerHTML += `
        <tr>
            <td>${c.name}</td>
            <td>${c.address}</td>
            <td>Rs. ${c.bill}</td>
            <td style="color: ${c.status === 'Paid' ? '#4ade80' : '#f87171'}">${c.status}</td>
        </tr>
        `;
    });
}

function search(query){
    let filtered = data.filter(c => 
        c.name.toLowerCase().includes(query.toLowerCase()) || 
        c.address.toLowerCase().includes(query.toLowerCase())
    );
    render(filtered);
}

// Initial render huda sabai data dekhaucha
render(data);