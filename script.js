function calculate() {

    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("rate").value);
    let t = Number(document.getElementById("time").value);

    let result = document.getElementById("result");

    if (p <= 0 || r < 0 || t <= 0 ||
        document.getElementById("principal").value === "" ||
        document.getElementById("rate").value === "" ||
        document.getElementById("time").value === "") {

        result.innerHTML = "Please enter valid values";
        result.style.color = "red";
        return;
    }

    let si = (p * r * t) / 100;
    let total = p + si;

    result.innerHTML =
        "Simple Interest: ₹" + si.toFixed(2) +
        "<br>Total Amount: ₹" + total.toFixed(2);

    result.style.color = "green";
}