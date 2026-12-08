function calculateSalary(grossSalary, taxPercentage) {

// Calculate tax

const tax = grossSalary * (taxPercentage / 100);

// Calculate net salary

const netSalary = grossSalary - tax;

//Return results

return {
    tax: tax,
    netSalary: netSalary,
};

}


// Get HTML elements
const grossInput = document.getElementById("grossSalary");
const taxInput = document.getElementById("taxPercentage");
const calculateButton = document.getElementById("calculateButton");

const taxResult = document.getElementById("taxResult");
const netResult = document.getElementById("netResult");

// Calculate button event
calculateButton.addEventListener("click", function() {

    const grossSalary = Number(grossInput.value);
    const taxPercentage = Number(taxInput.value);

    // Validate inputs
    if (grossSalary <= 0 || taxPercentage < 0 || taxPercentage > 100 ||
        grossInput.value === "" || taxInput.value === "") {
        alert("Please enter valid values.");
        return;
    }

    // Calculate salary
    const result = calculateSalary(grossSalary, taxPercentage);

    // Display results
    taxResult.textContent = result.tax.toFixed(2) + " €";
    netResult.textContent = result.netSalary.toFixed(2) + " €";

});
