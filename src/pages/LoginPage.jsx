export default function LoginPage() {
  return (
    <div className="container mt-5">
      <h1>Connect Your Account</h1>
      <p className="lead">Login to import your photos from your social media.</p>

      {/* This button will eventually call your backend /auth route */}
      <a href="/api/auth" className="btn btn-dark mt-3">
        Connect Social Network
      </a>
    </div>
  );
}

