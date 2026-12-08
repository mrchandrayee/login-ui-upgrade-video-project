(() => {
  const notice = document.getElementById("notice");
  let noticeTimer;
  function showNotice(message) {
    notice.textContent = message;
    notice.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.classList.remove("show"), 2600);
  }

  // Password visibility control, matching the eye button shown in the source.
  document.querySelectorAll("[data-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.toggle);
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      button.classList.toggle("is-visible", visible);
      button.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    });
  });

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  function wireLogin(formId, emailId, passwordId, errorId, variant) {
    const form = document.getElementById(formId);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const email = document.getElementById(emailId).value.trim();
      const password = document.getElementById(passwordId).value;
      const error = document.getElementById(errorId);
      if (!isValidEmail(email)) {
        error.textContent = "Please enter a valid email address.";
        document.getElementById(emailId).focus();
        return;
      }
      if (!password) {
        error.textContent = "Please enter your password.";
        document.getElementById(passwordId).focus();
        return;
      }
      error.textContent = "";
      showNotice(`${variant} login form submitted. Connect your authentication API to sign in.`);
    });
  }
  wireLogin("basicForm", "basicEmail", "basicPassword", "basicError", "Basic");
  wireLogin("premiumForm", "premiumEmail", "premiumPassword", "premiumError", "Premium");

  document.querySelectorAll("[data-forgot]").forEach(button => {
    button.addEventListener("click", () => showNotice("Forgot password selected. Connect this action to your password recovery screen."));
  });
  document.querySelectorAll("[data-signup]").forEach(button => {
    button.addEventListener("click", () => showNotice("Sign up selected. Connect this action to your registration screen."));
  });
})();