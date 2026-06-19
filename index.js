var audi = [
    ["R1S1", "R1S2", "R1S3"],
    ["R2S1", "R2S2", "R2S3"],
    ["R3S1", "R3S2", "R3S3"]
];

function printSeats() {
    var seats = "";

    for (var i = 0; i < audi.length; i++) {
        var rowLine = "";

        for (var j = 0; j < audi[i].length; j++) {
            rowLine += audi[i][j] + " ";
        }

        seats += rowLine + "\n";
    }

    return seats;
}

function allSeatsBooked() {
    for (var i = 0; i < audi.length; i++) {
        for (var j = 0; j < audi[i].length; j++) {
            if (audi[i][j] !== "X") {
                return false;
            }
        }
    }
    return true;
}

// MAIN LOOP (this was missing)
while (true) {

    if (allSeatsBooked()) {
        console.log("All seats are booked.");
        console.log("You cannot book any more seats.");
        break;
    }

    var selectedOption = prompt(
        "Please select one of the following options:\n" +
        "0. Exit\n" +
        "1. Book your seat"
    );

    if (selectedOption === "0") {
        break;
    }

    else if (selectedOption === "1") {

        console.log(printSeats());

        var row;

        for (;;) {
            row = +prompt("Select row");

            if (row >= 1 && row <= audi.length) {
                break;
            }
  
            console.log("Wrong row. Please enter a correct row.");
        }

        var col;

        for (;;) {
            col = +prompt("Select column");

            if (col >= 1 && col <= audi[row - 1].length) {
                break;
            }

            console.log("Wrong column. Please enter a correct column.");
        }

        if (audi[row - 1][col - 1] === "X") {
            console.log("Seat already booked.");
        } else {
            audi[row - 1][col - 1] = "X";
            console.log("Seat booked successfully.");
            console.log(printSeats());
        }
    }

    else {
        console.log("Wrong input.");
    }
}