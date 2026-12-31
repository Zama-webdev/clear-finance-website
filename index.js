let startBalance = document.getElementById("starting-balance");
let monthlyContributions = document.getElementById("monthly-contributions");
let interestRates = document.getElementById("interest-rates");
let timeHorizon = document.getElementById("time-horizon");
let calculateBtn = document.getElementById("calculate-btn");

calculateBtn.addEventListener("click", function() {
    let startAmount = Number(document.getElementById("starting-balance").value);
    let monthlyAmount = Number(document.getElementById("monthly-contributions").value);
    let interestAmount = Number(document.getElementById("interest-rates").value);
    let timeAmount = Number(document.getElementById("time-horizon").value);

    for(let monthCounter=0; monthCounter<timeAmount * 12; monthCounter++) {
        startAmount = startAmount + monthlyAmount;
        startAmount = startAmount + (startAmount * (interestAmount / 12 / 100))
    }
    
    document.getElementById("result").innerText = `FInal amount: R` + startAmount.toFixed(2);
});