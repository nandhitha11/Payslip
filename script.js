// Calendar
const monthYear = document.getElementById("month-year");
const datesContainer = document.getElementById("calendar-dates");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

function renderCalendar(month, year) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    datesContainer.innerHTML = "";

    monthYear.textContent = `${new Date(year, month).toLocaleString("default", { month: "long" })} ${year}`;

    for (let i = 0; i < firstDay; i++) {
        datesContainer.innerHTML += `<div></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const today = new Date();
        const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
        datesContainer.innerHTML += `<div class="${isToday ? 'today' : ''}">${day}</div>`;
    }
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentMonth, currentYear);
    });

    nextBtn.addEventListener("click", () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentMonth, currentYear);
    });

    renderCalendar(currentMonth, currentYear);
}

// Payroll & Payslip logic
document.addEventListener('DOMContentLoaded', function () {
    // Handle Payroll Form Submission
    const payrollForm = document.getElementById('payrollForm');
    
    if (payrollForm) {
        payrollForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const inputs = payrollForm.querySelectorAll('input');
            const payrollData = {
                name: inputs[0].value,
                role: inputs[1].value,
                empId: inputs[2].value,
                date: inputs[3].value,
                workingDays: inputs[4].value,
                basicSalary: inputs[5].value,
                totalSalary: inputs[6].value,
                presentDays: inputs[7].value,
                leaveDays: inputs[8].value,
                additions: inputs[9].value,
                deductions: inputs[10].value
            };

            localStorage.setItem('payslipData', JSON.stringify(payrollData));
            alert('Payroll submitted successfully!');
            payrollForm.reset();
        });
    }

    // Load Payslip Data
    const payslipContainer = document.getElementById('payslipData');
    if (payslipContainer) {
        const payslipData = JSON.parse(localStorage.getItem('payslipData'));

        if (payslipData) {
            payslipContainer.innerHTML = `
                <tr><td><strong>Name:</strong></td><td>${payslipData.name}</td></tr>
                <tr><td><strong>Role:</strong></td><td>${payslipData.role}</td></tr>
                <tr><td><strong>Employee ID:</strong></td><td>${payslipData.empId}</td></tr>
                <tr><td><strong>Date:</strong></td><td>${payslipData.date}</td></tr>
                <tr><td><strong>Working Days:</strong></td><td>${payslipData.workingDays}</td></tr>
                <tr><td><strong>Basic Salary:</strong></td><td>${payslipData.basicSalary}</td></tr>
                <tr><td><strong>Total Salary:</strong></td><td>${payslipData.totalSalary}</td></tr>
                <tr><td><strong>Present Days:</strong></td><td>${payslipData.presentDays}</td></tr>
                <tr><td><strong>Leave Days:</strong></td><td>${payslipData.leaveDays}</td></tr>
                <tr><td><strong>Additions:</strong></td><td>${payslipData.additions}</td></tr>
                <tr><td><strong>Deductions:</strong></td><td>${payslipData.deductions}</td></tr>
            `;
        } else {
            payslipContainer.innerHTML = `<tr><td colspan="2">No payroll data found.</td></tr>`;
        }
    }

    // PDF Download
    const downloadBtn = document.getElementById('downloadPDF');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            doc.text("Employee Payslip", 10, 10);

            let y = 20;
            document.querySelectorAll('#payslipData tr').forEach(row => {
                const cells = row.querySelectorAll('td');
                doc.text(`${cells[0].innerText} ${cells[1].innerText}`, 10, y);
                y += 10;
            });

            doc.save("payslip.pdf");
        });
    }
});
