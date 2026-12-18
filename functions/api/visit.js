const recipient = "gracenhim@comcast.net";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function onRequestPost({ request, env }) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "Expected a JSON request." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 12_000) {
    return jsonResponse({ error: "The message is too large." }, 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "The request body must be valid JSON." }, 400);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ error: "The request must include a name, email, and message." }, 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return jsonResponse({ error: "The form submission is invalid." }, 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 1 || name.length > 100) {
    return jsonResponse({ error: "Enter a name of 1 to 100 characters." }, 400);
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    return jsonResponse({ error: "Enter a valid email address." }, 400);
  }
  if (message.length < 1 || message.length > 5000) {
    return jsonResponse({ error: "Enter a message of 1 to 5000 characters." }, 400);
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) {
    console.error("Visit form email settings are missing from the Cloudflare Pages environment.");
    return jsonResponse({ error: "The message service is not configured." }, 503);
  }

  let response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [recipient],
        reply_to: email,
        subject: "New website visit request",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
  } catch (error) {
    console.error("Could not reach the email provider for a visit request.", error);
    return jsonResponse({ error: "The message could not be sent. Please try again later." }, 502);
  }

  if (!response.ok) {
    console.error(`Email provider rejected a visit request with status ${response.status}.`);
    return jsonResponse({ error: "The message could not be sent. Please try again later." }, 502);
  }

  return jsonResponse({ message: "Your message has been sent." }, 200);
}
