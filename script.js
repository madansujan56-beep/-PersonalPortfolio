
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {

        const response = await fetch("https://sujan-portfolio-backend.onrender.com/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })

        });

        const result = await response.json();

        alert(result.message);

        if (response.ok) {
            contactForm.reset();
        }

    } catch (error) {

        alert("Unable to send your message. Please try again.");

        console.error(error);

    }

});
