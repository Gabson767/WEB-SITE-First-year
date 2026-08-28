const form = document.getElementById("Enquiryact");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault(); 

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (name === "" || email === "" || message === "") {
            alert("Please fill in all required fields.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Store form data
        const formdata = new FormData(form);

        // AJAX request
        fetch(form.action, {
            method: "POST",
            body: formdata
        })
        .then(res => res.text())
        .then(data => { 
            alert(data); // show PHP response
            form.reset(); // clear the form
        })
        .catch(() => alert("There was an error submitting your enquiry. Please try again later."));
    });
}

// SEARCH FUNCTION
function searchProfessionals() {
    const input = document.getElementById("searchbox").value.toLowerCase();
    const elements = document.querySelectorAll("h2, li");
    let found = false;

    elements.forEach(element => {
        element.style.backgroundColor = ""; // reset color

        if (element.textContent.toLowerCase().includes(input) && input !== "") {
            element.style.backgroundColor = "lightgreen"; // highlight matches
            found = true;
        }
    });

    if (!found && input !== "") {
        alert("No matching healthcare professionals found.");
    }
}
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || phone === "" || message === "") {
            alert("Please fill in all required fields.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
        if (!/^\+?\d{7,15}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }
        const formdata = new FormData(contactForm);
        fetch(contactForm.action, {
            method: "POST",
            body: formdata
        })
        .then(res => res.text())
        .then(data => {
            alert(data);
            contactForm.reset();
        })
        .catch(() => alert("There was an error submitting your message. Please try again later."));
    });
}