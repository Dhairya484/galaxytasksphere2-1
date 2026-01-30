function convert() {
    let value = parseFloat(document.getElementById("inputTemp").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;

    if (isNaN(value)) {
        document.getElementById("result").innerText = "Enter a valid number";
        return;
    }

    let temp;

    // Convert to Celsius
    if (from === "C") temp = value;
    if (from === "F") temp = (value - 32) * 5 / 9;
    if (from === "K") temp = value - 273.15;

    // Convert from Celsius to target
    if (to === "C") temp = temp;
    if (to === "F") temp = (temp * 9 / 5) + 32;
    if (to === "K") temp = temp + 273.15;

    document.getElementById("result").innerText =
        "Result: " + temp.toFixed(2);
}
