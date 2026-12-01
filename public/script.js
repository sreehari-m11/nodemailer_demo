const contactForm = document.getElementById('contactForm');
const result = document.getElementById('result');
const submitBtn = document.getElementById('submitBtn');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const data = {
        name,
        email,
        message
    };

    try {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        result.textContent = "";
        const response = await fetch('/send-email', {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify(data)
        })
        const responseData = await response.json();
        result.textContent = responseData.message;

        if (response.ok) {
            result.style.color = "green"
            contactForm.reset();
        } else {
            result.style.color = "red";
        }
    } catch (error) {
        console.log(error);
        result.textContent = "something went wrong";
        result.style.color = "red";
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Email"
    }
})