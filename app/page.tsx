import Image from "next/image";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome</h1>
      <a href="/login">Login</a> | <a href="/register">Register</a>
    </div>
  );
}

