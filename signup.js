import { supabase } from "./supabase-config.js";

document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");
  const message = document.getElementById("signupMessage");

  if (!signupForm || !message) {
    return;
  }

  const submitButton = signupForm.querySelector('button[type="submit"]');

  function showMessage(text, type) {
    message.textContent = text;
    message.hidden = false;
    message.style.marginTop = "16px";
    message.style.color = type === "error" ? "#b42318" : "#26734d";
  }

  signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim().toLowerCase();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullName) {
      showMessage("Please enter your full name.", "error");
      return;
    }

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      showMessage(
        "Username must be 3-20 characters and contain only letters, numbers, or underscores.",
        "error"
      );
      return;
    }

    if (password !== confirmPassword) {
      showMessage("The passwords do not match. Please try again.", "error");
      return;
    }

    if (password.length < 8) {
      showMessage("Your password must contain at least 8 characters.", "error");
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "CREATING ACCOUNT...";
    }

    message.hidden = true;

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            username: username,
            full_name: fullName
          },
          emailRedirectTo: window.location.origin + "/login.html"
        }
      });

      if (error) {
        showMessage(error.message, "error");
        return;
      }

      if (data.user && !data.session) {
        showMessage(
          "Your signup request was received. Check your email for a verification link before logging in.",
          "success"
        );
      } else if (data.user && data.session) {
        showMessage(
          "Your account has been created successfully. You are now signed in.",
          "success"
        );
      } else {
        showMessage("Signup could not be completed. Please try again.", "error");
      }

    } catch (error) {
      showMessage("Something went wrong. Please try again.", "error");

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "CREATE ACCOUNT ↗";
      }
    }
  });
});