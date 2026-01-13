//Function to calculate VAT amount and total amount to pay plus VAT
function calculateVAT ()
{
    
    const amountInput = $('input[name=amount]').val();
    
    //Clear previous message
    $("#vatAmount").html("");
    $("#totalAmount").html("");
    $("#errorMessage").html("");

    const amount = parseFloat(amountInput);

    if (isNaN(amount) || amount <= 0) 
    {
        $("#errorMessage").html("Please enter a valid amount");
    }
    else
    {
        let selectedVatToUse;
        if($('input[name=customizedVatOrNot]:checked').length > 0)
        {
            selectedUserType = $("input[name=customizedVatOrNot]:checked").val();
        }
        else
        {
            selectedUserType = "";
        }

        if(selectedUserType == "")
        {
            $("#errorMessage").html("Please select/set the VAT percentage to use");
        }
        else if(selectedUserType == 1)//If radio to use 7.5% is selected
        {
            let calculatedVat = 0.075 * amount;
            $("#vatAmount").html("7.5% VAT: " + "<b>" + calculatedVat.toFixed(2) + "</b>");
            $("#totalAmount").html("Amount + VAT: " + "<b>" + (calculatedVat + amount).toFixed(2) + "</b>");
        }
        else if(selectedUserType == 2)//If radio to use different percentage is selected
        {
            let differentVatPercentage  = parseFloat($('input[name=newVatPercentage]').val());
            if (isNaN(differentVatPercentage) || differentVatPercentage <= 0) 
            {
                $("#errorMessage").html("VAT percentage should be between 0 and 100");
            }
            else
            {
                let calculatedVat = (differentVatPercentage/100) * amount;
                $("#vatAmount").html(differentVatPercentage + " VAT: " + "<b>" + calculatedVat.toFixed(2) + "</b>");
                $("#totalAmount").html("Amount + VAT: " + "<b>" + (calculatedVat + amount).toFixed(2) + "</b>");
            }
        }
    }
}

//even to triggered whenever a radio button is clicked/changed
$('input[type="radio"][name="customizedVatOrNot"]').on('change', function() {
    if ($(this).is(':checked')) 
    {
        let selectedValue = $(this).val();
        if(selectedValue == 1)
        {
            hideDifferentVatField();
        }
        else if(selectedValue == 2)
        {
            showDifferentVatField();
        }
    }
});

//Function to show or hide input field based on VAT type selected through the radio button.
function showDifferentVatField()
{
   $('#differentVatId').html("<input type='number' id='newVatPercentage' name='newVatPercentage' placeholder='Enter different Percentage for VAT'>");
}

//Function to hide or hide input field based on VAT type selected through the radio button.
function hideDifferentVatField()
{
    $('#differentVatId').html("");
}

hideDifferentVatField();