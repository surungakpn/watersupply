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
    renderCustomerTable(data);

    // Form data fields clear garna ko lagi
    nameInput.value = "";
    addressInput.value = "";
    billInput.value = "";
}

function renderCustomerTable(dataset){
    let table = document.getElementById("table");
    table.innerHTML = "";

    if(dataset.length === 0) {
        table.innerHTML = `<tr><td colspan="4" style="text-align:center;">No Customer Matched</td></tr>`;
        return;
    }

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

// First ra Second name match garne smart search function
function searchCustomer(query){
    let lowercaseQuery = query.toLowerCase().trim();
    
    let filtered = data.filter(c => {
        let fullName = c.name.toLowerCase();
        // Yesle name bhitra single word, first name, last name j match bhaye pani data display garchha
        return fullName.includes(lowercaseQuery);
    });
    
    renderCustomerTable(filtered);
}

// Setup table view initially
renderCustomerTable(data);