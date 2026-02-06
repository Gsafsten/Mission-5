$(document).ready(function () {

    // CHANGE IS HERE:
    // .off("click") removes any existing listeners so they don't stack up.
    // .click(...) adds the single new listener.
    $("#calculate-btn").off("click").click(function () {

        // 1. Get values
        var hoursText = $("#hours-input").val();
        var hours = parseFloat(hoursText);
        var rate = 20;

        // 2. Validation
        if (hours <= 0 || isNaN(hours)) {
            $("#result-message").css("color", "red");
            $("#result-message").text("Please enter a valid positive number of hours.");
            alert("Please enter a valid positive number of hours.");
        } else {
            // 3. Success Case
            var totalCost = hours * rate;
            var message = "Total Cost: $" + totalCost.toFixed(2);

            $("#result-message").css("color", "black");
            $("#result-message").text(message);

            alert(message);
        }
    });
});