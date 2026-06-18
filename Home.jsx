import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="position-relative">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
          alt="Office"
          className="img-fluid w-100"
          style={{ height: "500px", objectFit: "cover" }}
        />

        <div
          className="position-absolute top-50 start-50 translate-middle text-center text-white"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "25px",
            borderRadius: "10px",
          }}
        >
          <h1 className="display-4 fw-bold">ABC Office Management</h1>
          <p className="lead">
            Professional Office Management Solutions
          </p>

          <button className="btn btn-primary me-2">
            Get Started
          </button>

          <Link
           to="/about-details"
           className="btn btn-outline-light"
          >
  Learn More
</Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Our Services</h2>

        <div className="row g-4">
          <div className="col-md-4">
  <Link
    to="/employee-management"
    style={{ textDecoration: "none", color: "inherit" }}
  >
    <div className="card shadow">
      <img
        src="https://picsum.photos/400/300?1"
        className="card-img-top"
        alt="Service 1"
      />
      <div className="card-body text-center">
        <h5 className="card-title">Employee Management</h5>
        <p className="card-text">
          Manage employee records efficiently.
        </p>
      </div>
    </div>
  </Link>
</div>

          <div className="col-md-4">
            <div className="card shadow">
              <img
                src="https://picsum.photos/400/300?2"
                className="card-img-top"
                alt="Service 2"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Payroll System</h5>
                <p className="card-text">
                  Easy salary and payroll management.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <img
                src="https://picsum.photos/400/300?3"
                className="card-img-top"
                alt="Service 3"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Attendance Tracking</h5>
                <p className="card-text">
                  Monitor employee attendance easily.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h2>Why Choose Us?</h2>
          <p className="mt-3">
            We provide modern office management solutions with
            employee tracking, payroll management, and reporting.
          </p>
        </div>

        {/* Products Section */}
<div className="container my-5">
  <h2 className="text-center mb-4">Our Products</h2>

  <div className="row g-4">
    <div className="col-md-4">
      <div className="card shadow">
        <img
          src="https://picsum.photos/400/300?4"
          className="card-img-top"
          alt="HR Software"
        />
        <div className="card-body text-center">
          <h5>HR Management System</h5>
          <p>Complete employee management solution.</p>
          <button className="btn btn-primary">
            View Details
          </button>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card shadow">
        <img
          src="https://picsum.photos/400/300?5"
          className="card-img-top"
          alt="Payroll"
        />
        <div className="card-body text-center">
          <h5>Payroll Software</h5>
          <p>Salary and payroll automation system.</p>
          <button className="btn btn-primary">
            View Details
          </button>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card shadow">
        <img
          src="https://picsum.photos/400/300?6"
          className="card-img-top"
          alt="Attendance"
        />
        <div className="card-body text-center">
          <h5>Attendance System</h5>
          <p>Track employee attendance efficiently.</p>
          <button className="btn btn-primary">
            View Details
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* About Us Section 1 */}
<div className="container my-5">
  <div className="row align-items-center">
    <div className="col-md-6">
      <h2>About Our Company</h2>
      <p>
        ABC Office Management is a leading provider of office
        management solutions. We help organizations streamline
        employee management, payroll processing, attendance
        tracking, and reporting systems.
      </p>

      <p>
        Our mission is to simplify office operations through
        innovative technology and efficient workflows.
      </p>

      <button className="btn btn-primary">
        Read More
      </button>
    </div>

    <div className="col-md-6">
      <img
        src="https://picsum.photos/600/400?7"
        alt="About Us"
        className="img-fluid rounded shadow"
      />
    </div>
  </div>
</div>

{/* About Us Section 2 */}
<div className="container my-5">
  <div className="row align-items-center">

    <div className="col-md-6">
      <img
        src="https://picsum.photos/600/400?8"
        alt="Our Vision"
        className="img-fluid rounded shadow"
      />
    </div>

    <div className="col-md-6">
      <h2>Our Vision & Goals</h2>
      <p>
        We aim to become a trusted partner for businesses by
        providing modern office management solutions that improve
        productivity and employee satisfaction.
      </p>

      <p>
        Our platform enables companies to manage teams, monitor
        attendance, process payroll, and generate insightful
        reports efficiently.
      </p>

      <button className="btn btn-success">
        Learn More
      </button>
    </div>

  </div>
</div>

{/* Contact Section */}
<div className="container my-5">
  <div className="row">

    {/* Left Side */}
    <div className="col-md-5">
      <div className="card shadow h-100">
        <div className="card-body">
          <h3>Contact Information</h3>
          <hr />

          <p><strong>📍 Address:</strong><br />
          ABC Office, Hyderabad, India</p>

          <p><strong>📞 Phone:</strong><br />
          +91 9876543210</p>

          <p><strong>✉️ Email:</strong><br />
          info@abcoffice.com</p>

          <p><strong>🕒 Working Hours:</strong><br />
          Mon - Sat : 9 AM - 6 PM</p>
        </div>
      </div>
    </div>

    {/* Right Side */}
    <div className="col-md-7">
      <div className="card shadow">
        <div className="card-body p-4">
          <h3 className="mb-4">Send Message</h3>

          <form>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Your Name"
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Your Email"
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              className="form-control mb-3"
              placeholder="Message"
            ></textarea>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>

  </div>
</div>
</div>
      </div>
    </>
  );
}

export default Home;