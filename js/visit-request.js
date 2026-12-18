const visitRequestForm = document.querySelector("#visit-request-form");

if (visitRequestForm) {
  const status = document.querySelector("#visit-request-status");
  const submitButton = visitRequestForm.querySelector('button[type="submit"]');

  visitRequestForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "Sending your message…";
    status.removeAttribute("data-state");
    submitButton.disabled = true;

    const formData = new FormData(visitRequestForm);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch(visitRequestForm.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("We couldn’t send your message. Please try again later.");
      }

      visitRequestForm.reset();
      status.textContent = "Thank you. Your message has been sent.";
    } catch (error) {
      console.error("Visit request submission failed.", error);
      status.dataset.state = "error";
      status.textContent = error instanceof Error
        ? error.message
        : "We couldn’t send your message. Please try again later.";
    } finally {
      submitButton.disabled = false;
    }
  });
}
