function updateDashboardSummary(){
    document.getElementById("total").innerText = data.length;
    document.getElementById("paid").innerText = data.filter(c => c.status == "Paid").length;
    document.getElementById("unpaid").innerText = data.filter(c => c.status == "Unpaid").length;
    
    // Revenue total calculation
    let totalRevenue = data.reduce((a, b) => a + (Number(b.bill) || 0), 0);
    document.getElementById("revenue").innerText = "Rs. " + totalRevenue;
}

// Table layout ma data render garne core logic
function renderDashboardTable(dataset) {
    let dTable = document.getElementById("dashboardTable");
    dTable.innerHTML = "";
    
    if(dataset.length === 0) {
        dTable.innerHTML = `<tr><td colspan="4" style="text-align:center;">No Record Found</td></tr>`;
        return;
    }

    dataset.forEach(c => {
        dTable.innerHTML += `
        <tr>
            <td>${c.name}</td>
            <td>${c.address}</td>
            <td>Rs. ${c.bill}</td>
            <td style="color: ${c.status === 'Paid' ? '#4ade80' : '#f87171'}">${c.status}</td>
        </tr>
        `;
    });
}

// Total, Paid, Unpaid cards ma click garda filter garne algorithm
function filterBy(statusType) {
    let titleEl = document.getElementById("listTitle");
    if(statusType === 'all') {
        titleEl.innerText = "All Customers List";
        renderDashboardTable(data);
    } else {
        titleEl.innerText = `${statusType} Customers List`;
        let filtered = data.filter(c => c.status === statusType);
        renderDashboardTable(filtered);
    }
}

// Revenue card click: Profit / Loss system calculation logic
function calculateRevenue() {
    let totalPaid = data.filter(c => c.status === "Paid").reduce((sum, c) => sum + Number(c.bill), 0);
    let totalDue = data.filter(c => c.status === "Unpaid").reduce((sum, c) => sum + Number(c.bill), 0);
    
    // Formula: Net Balance = Total Received (Paid) - Due Pending (Loss/Risk)
    let netResult = totalPaid - totalDue;
    let statusText = netResult >= 0 ? "📈 Net Profit" : "📉 Net Loss";

    let popup = document.getElementById("calculationDisplay");
    popup.style.display = "block";
    popup.innerHTML = `
        <h3>📊 Financial Analytics Report:</h3>
        <p><strong>Total Cash Received (Paid):</strong> Rs. ${totalPaid}</p>
        <p><strong>Total Outstanding (Due/Unpaid):</strong> Rs. ${totalDue}</p>
        <hr style="border: 0.5px solid #e2e8f0;">
        <p style="font-size: 18px;"><strong>Calculation (Paid - Due):</strong> Rs. ${totalPaid} - Rs. ${totalDue} = <strong>Rs. ${netResult}</strong></p>
        <p style="font-size: 20px; font-weight: bold;">Status: ${statusText}</p>
    `;
}

// Initial Loading executions
updateDashboardSummary();
renderDashboardTable(data);