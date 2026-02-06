// Open Modal with Document Details
function openDocModal(title, date, type, source, desc, relevance) {
  // Populate Data
  document.getElementById("m_title").innerText = title;
  document.getElementById("m_date").innerText = date;
  document.getElementById("m_type").innerText = type;
  document.getElementById("m_source").innerText = source;
  document.getElementById("m_desc").innerText = desc;
  document.getElementById("m_relevance").innerText = relevance;

  // Show Modal
  document.getElementById("doc_details_modal").showModal();
}

// simple form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const fileInput = document.getElementById("file");
    const file = fileInput.files[0];

    // 1. Check Name
    if (name === "") {
      alert("Error: Please enter your Name.");
      return;
    }

    // 2. Check Email

    if (email === "") {
      alert("Error: Please enter a valid Email address.");
      return;
    }

    // 3. Check Subject
    if (subject === "") {
      alert("Error: Please select a Subject.");
      return;
    }

    // 4. Check Message
    if (message === "") {
      alert("Error: Message cannot be empty.");
      return;
    }

    // 5. Check File
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (!allowedTypes.includes(file.type)) {
        alert("Error: Invalid file type! Only JPG, PNG, PDF allowed.");
        return;
      }
      if (file.size > maxSize) {
        alert("Error: File is too large! Max size 5MB.");
        return;
      }
    }

    // successful submission
    console.log("Success: Form Data", { name, email, subject, message });
    alert("Success! Your message has been sent successfully.");
    contactForm.reset();
  });
}
