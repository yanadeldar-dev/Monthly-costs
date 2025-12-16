const button = document.querySelector("#btn");
button.addEventListener("click", calculateAmount);

function calculateAmount(e) {
    e.preventDefault();
    const income = document.querySelector("#income").value;
    const rental = document.querySelector("#rental").value;
    const housing = document.querySelector("#housing").value;
    const products = document.querySelector("#products").value;
    const med = document.querySelector("#med").value;
    const gym = document.querySelector("#gym").value;
    const beauty = document.querySelector("#beauty").value;
    const kids = document.querySelector("#kids").value;
    

    if (income === ""  || rental === "" || housing === "" || products === "" || med === "" || gym === "" || beauty === "" || kids === "" ) {
        Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Please fill the field!",
});
    }


    let generalExpenses = rental + housing + products + med + gym + beauty + kids;
    let residualAmount = income - (rental + housing + products + med + gym + beauty + kids);
    let expensesForChildren = kids;

    generalExpenses = generalExpenses.toFixed(2);
    residualAmount = residualAmount.toFixed(2);
    expensesForChildren = expensesForChildren.toFixed(2);

    document.querySelector("#expenses").textContent = generalExpenses;
    document.querySelector("#residual").textContent = residualAmount;
    document.querySelector("#children").textContent = expensesForChildren;
}
