function checkSeats() {
    let availableSeats = totalSeats - bookedSeats;

    if (availableSeats > 0) {
        return true;
    } else {
        return false;
    }
}

let age = 23;


if (checkAge(age)) {
    console.log("Age eligible");

    if (checkSeats()) {
        console.log("Seats available");
        console.log("Booking successful!");

        bookedSeats++;
    } else {
        console.log("No seats available");
    }

} else {
    console.log("Not eligible: Age must be above 18");
}
