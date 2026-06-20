var audi = [
    ["R1S1", "R1S2", "R1S3"],
    ["R2S1", "R2S2", "R2S3"],
    ["R3S1", "R3S2", "R3S3"]
];

function showSeats() {
    var allseats = "";

    for (var i = 0; i < audi.length; i++) {
        for (var j = 0; j < audi[i].length; j++) {
            allseats += audi[i][j] + " ";
        }
        allseats += "\n";
    }

    console.log(allseats);
}

function booked() {
    for (var i = 0; i < audi.length; i++) {
        for (var j = 0; j < audi[i].length; j++) {
            if (audi[i][j] !== "X") {
                return false;
            }
        }
    }
    return true;
}

function runBooking() {

    if (booked()) {
        console.log("All seats are booked. System closed.");
        return;
    }

    var option = prompt("0. Exit\n1. Book Seat");

    if (option === "0") {
        console.log("Exited");
        return;
    }

    if (option !== "1") {
        console.log("Invalid choice");
        return;
    }

    showSeats();

    var r = +prompt("Enter row (1-3)");
    if (r < 1 || r > audi.length) {
        console.log("Wrong row");
    }

    var c = +prompt("Enter column (1-3)");
    if (c < 1 || c > audi[r - 1].length) {
        console.log("Wrong column");
    }

    if (audi[r - 1][c - 1] === "X") {
        console.log("Already booked");
    }

    audi[r - 1][c - 1] = "X";
    console.log("Seat booked successfully");

    showSeats();

    runBooking();
}

runBooking();