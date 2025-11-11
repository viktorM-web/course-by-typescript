var electricityUserData = {
    readings: 95,
    units: "kWt",
    mode: "double"
};
var waterUserData = {
    readings: 3,
    units: "m3"
};
var elRate = 0.45;
var wRate = 2;
var monthPayments = [0, 0];
var calculatePayments = function (elData, wData, elRate, wRate) {
    if (elData.mode === "double" && elData.readings < 50) {
        monthPayments[0] = elData.readings * elRate * 0.7;
    }
    else {
        monthPayments[0] = elData.readings * elRate;
    }
    monthPayments[1] = wData.readings * wRate;
};
calculatePayments(electricityUserData, waterUserData, elRate, wRate);
var sentInvoice = function (_a, electricityUserData, waterUserData) {
    var el = _a[0], water = _a[1];
    var text = "\tHello!\n\tThis month you used ".concat(electricityUserData.readings, " ").concat(electricityUserData.units, " of electricity\n\tIt will cost ").concat(el, " $\n\t\n\tThis month you used ").concat(waterUserData.readings, " ").concat(waterUserData.units, " of water\n\tIt will cost ").concat(water, " $");
    return text;
};
console.log(sentInvoice(monthPayments, electricityUserData, waterUserData));
