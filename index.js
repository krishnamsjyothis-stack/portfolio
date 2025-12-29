emailjs.init("Pe0m3dEYwzb9UC7Rx");

document.getElementById("submit-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("username").value 
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value


  
  if (name === "") {
    alert("Name is required");
    return;
  }

  if (/\d/.test(name)) {
    alert("Name should not contain numbers");
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    alert("Please enter a valid Gmail address");
    return;
  }


  if (message === "") {
    alert("Message is required");
    return;
  }

  const params = {
    username: name,
    email: email,
    message: message
  };

  emailjs.send("service_7b2mxwp", "template_1unlrkg", params)
    .then(() => {
      document.getElementById("submit-form").reset();
      alert("Your message sent successfully!");
    })
    .catch((error) => {
      console.error(error);
      alert("Failed to send message");
    });
});