let expenses = JSON.parse(localStorage.getItem('farmExpenses')) || [];

    const form = document.getElementById('expense-form');
    const tableBody = document.getElementById('table-body');

    function updateDashboard() {
        const total = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);
        document.getElementById('total-val').innerText = `$${total.toFixed(2)}`;
        document.getElementById('count-val').innerText = expenses.length;
        
        if(expenses.length > 0) {
            const lastEntry = expenses[expenses.length - 1].date;
            document.getElementById('last-date').innerText = lastEntry;
        }

        renderTable();
        localStorage.setItem('farmExpenses', JSON.stringify(expenses));
    }

    function renderTable() {
        tableBody.innerHTML = '';
        // Show last 10 entries first
        [...expenses].reverse().forEach((item, index) => {
            const realIndex = expenses.length - 1 - index;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.date}</td>
                <td>
                    <strong>${item.desc}</strong><br>
                    <span class="category-tag">${item.category}</span>
                </td>
                <td>$${parseFloat(item.amount).toFixed(2)}</td>
                <td><button class="btn-delete" onclick="deleteItem(${realIndex})">Delete</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    form.onsubmit = (e) => {
        e.preventDefault();
        const newExpense = {
            date: document.getElementById('date').value,
            desc: document.getElementById('desc').value,
            category: document.getElementById('category').value,
            amount: document.getElementById('amount').value
        };

        expenses.push(newExpense);
        form.reset();
        updateDashboard();
    };

    function deleteItem(index) {
        if(confirm('Remove this record?')) {
            expenses.splice(index, 1);
            updateDashboard();
        }
    }

    function exportCSV() {
        if (expenses.length === 0) return alert("No data to export.");
        
        let csvContent = "data:text/csv;charset=utf-8,Date,Description,Category,Amount\n";
        expenses.forEach(e => {
            csvContent += `${e.date},${e.desc},${e.category},${e.amount}\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "farm_expenses_report.csv");
        document.body.appendChild(link);
        link.click();
    }

    // Set default date to today
    document.getElementById('date').valueAsDate = new Date();
    
    // Initial Load
    updateDashboard();