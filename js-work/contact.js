
const appointmentForm = document.querySelector("#appointmentForm");

appointmentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Collect appointment details
    const appointment = {
        fullName: document.querySelector("#fullName").value.trim(),
        email: document.querySelector("#email").value.trim(),
        date: document.querySelector("#date").value,
        time: document.querySelector("#time").value,
        service: document.querySelector("#service").value,
        doctor: document.querySelector("#doctor").value,
        message: document.querySelector("#message").value.trim()
    };

    // Get saved appointments
    let appointments = JSON.parse(
        localStorage.getItem("bellevilleAppointments") || "[]"
    );

    // Save new appointment
    appointments.push(appointment);

    localStorage.setItem(
        "bellevilleAppointments",
        JSON.stringify(appointments)
    );

    // Confirmation
    alert(
        "Thank you for trusting BelleVille Dental!\n\n" 
     
    );

    // Clear form
    appointmentForm.reset();

});
