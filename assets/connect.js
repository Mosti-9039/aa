async function sendForm(e) {
  e.preventDefault();

  const data = {
    name: document.querySelector("[name=name]").value,
    email: document.querySelector("[name=email]").value,
    message: document.querySelector("[name=message]").value
  };

  const res = await fetch("http://localhost:5000/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    alert("Message sent!");
  } else {
    alert("Error sending message");
  }
}