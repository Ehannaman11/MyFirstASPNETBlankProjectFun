$(document).ready(function () {
    $('#calculateBtn').click(function () {
        // Get values
        var hours = parseFloat($('#hours').val());
        var game = $('#game').val();
        var rateText = $('#rate').val();

        // Validate hours
        if (isNaN(hours) || hours <= 0) {
            $('#errorMessage').text('Please enter a positive number of hours').show();
            $('#total').val('');
            return;
        }

        // Hide error
        $('#errorMessage').hide();

        // Parse rate (remove $ and commas)
        var rate = parseFloat(rateText.replace(/[$,]/g, ''));

        // Calculate total
        var total = hours * rate;

        // Display result
        $('#total').val('$' + total.toFixed(2));
    });

    // Clear error when user types
    $('#hours').on('input', function () {
        $('#errorMessage').hide();
    });
});