import React, { useState } from "react";
import LoginForm from "./components/form";
import SignUpForm from "./components/AuthForm";

function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [actionType, setActionType] = useState("login"); // ✅ new state

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {user ? (
        <div className="text-center">
          <h1 className="text-3xl font-bold">Welcome, {user}!</h1>
          <p className="mt-2">
            {actionType === "signup"
              ? "Your account was created successfully!"
              : "You are now logged in!"}
          </p>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <div className="mb-4 text-center">
            <h2 className="text-2xl font-bold mb-2">
              {isLogin ? "Login" : "Sign Up"}
            </h2>
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-500 underline text-sm"
            >
              {isLogin
                ? "Don't have an account? Sign up"
                : "Already have an account? Log in"}
            </button>
          </div>

          {isLogin ? (
            <LoginForm
              onLogin={(email) => {
                setUser(email);
                setActionType("login"); // ✅ track login
              }}
            />
          ) : (
            <SignUpForm
              onSignUp={(email) => {
                setUser(email);
                setActionType("signup"); // ✅ track signup
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
