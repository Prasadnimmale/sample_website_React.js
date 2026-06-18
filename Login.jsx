function Login() {
  return (
    <div className="container mt-5">
      <h1>Login</h1>

      <form>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Username"
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
        />

        <button className="btn btn-success">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;