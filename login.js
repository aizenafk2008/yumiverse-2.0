import { supabase } from "./supabase-config.js";

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");

  if (!loginForm || !message) {
    return;
  }

  const submitButton = loginForm.querySelector('button[type="submit"]');

  function showMessage(text, type) {
    message.textContent = text;
    message.hidden = false;
    message.style.marginTop = "16px";
    message.style.color = type === "error" ? "#b42318" : "#26734d";
  }

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
      showMessage("Please enter your email address and password.", "error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "LOGGING IN...";
    }

    message.hidden = true;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
      });

      if (error) {
        showMessage(
          "Login failed. Check your email and password, then try again.",
          "error"
        );
        return;
      }

      if (data.user) {
        window.location.href = "profile.html";
      } else {
        showMessage("Login could not be completed. Please try again.", "error");
      }

    } catch (error) {
      showMessage("Something went wrong. Please try again.", "error");

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "LOG IN ↗";
      }
    }
  });
});

