
if (dateInput) {
    const today = new Date();
    dateInput.min = today.toISOString().split("T")[0];

    // Prevent Sunday bookings
    dateInput.addEventListener("change", function () {
        const selectedDate = new Date(this.value);

        if (selectedDate.getDay() === 0) {
            alert("❌ Sorry! MotoFix is closed on Sundays. Please choose another date.");
            this.value = "";
        }
    });
}

// Booking Function
function bookService() {

    const owner = document.getElementById("owner").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const bike = document.getElementById("bike").value.trim();
    const brand = document.getElementById("brand").value;
    const service = document.getElementById("service").value;
    const center = document.getElementById("center").value;
    const date = document.getElementById("serviceDate").value;
    const time = document.getElementById("time").value;
    const result = document.getElementById("result");

    // Validation
    if (owner === "") {
        alert("Please enter your full name.");
        return;
    }

    if (phone === "") {
        alert("Please enter your phone number.");
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        alert("Please enter a valid 10-digit Indian phone number.");
        return;
    }

    if (email === "") {
        alert("Please enter your email address.");
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (bike === "") {
        alert("Please enter your bike registration number.");
        return;
    }

    if (brand === "") {
        alert("Please select your bike brand.");
        return;
    }

    if (date === "") {
        alert("Please select a service date.");
        return;
    }

    // Generate Booking ID
    const bookingId = "MF" + Math.floor(Math.random() * 900000 + 100000);

    // Show Confirmation
    result.style.display = "block";

    result.innerHTML = `
        <h2 style="color:green;">✅ Booking Confirmed</h2>
        <hr><br>

        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p><strong>Customer:</strong> ${owner}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Bike Number:</strong> ${bike}</p>
        <p><strong>Bike Brand:</strong> ${brand}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Service Center:</strong> ${center}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>

        <br>

        <p style="color:#ff9800;font-weight:bold;">
        📩 A confirmation email and SMS will be sent once these features are connected.
        </p>
    `;

    // Scroll to confirmation
    result.scrollIntoView({
        behavior: "smooth"
    });

    // Clear form after booking
    document.getElementById("bookingForm").reset();

    // Reset minimum date
    if (dateInput) {
        const today = new Date();
        dateInput.min = today.toISOString().split("T")[0];
    }
}
