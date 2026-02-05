// auth.js
const SUPABASE_URL = "https://uccxiarheydqesrynssq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVjY3hpYXJoZXlkcWVzcnluc3NxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyMDUxNjQsImV4cCI6MjA4NTc4MTE2NH0.rJsZX-nynHly8zughkeLPAwto6T4bxkTt_DyCekIwB0";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

// SIGN UP
async function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    alert(error.message);
  } else {
    alert("Signup successful! Please check your email.");
  }
}

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert(error.message);
  } else {
    alert("Login successful!");
  }
}
