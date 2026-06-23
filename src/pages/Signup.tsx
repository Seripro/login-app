import { useState } from "react";
import { supabase } from "../utils/supabase.ts";
import { Link } from "react-router-dom";

export const Signup = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.auth.signUp({
      email,
      password,
    });
  };

  return (
    <div>
      <h1>新規登録</h1>
      <form onSubmit={handleSignUp}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit">新規登録</button>
      </form>
      <p>
        <Link to="/login">サインインはこちら</Link>
      </p>
    </div>
  );
};
