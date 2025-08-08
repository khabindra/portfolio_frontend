// import React from "react";

// const Contact = () => {
//   return (
//     <section id="contact">
//       <div class="container">
//         <div class="section-title">
//           <h2>Contact Me</h2>
//         </div>
//         <div class="contact-container">
//           <div class="contact-info">
//             <div class="info-card">
//               <div class="info-icon">
//                 <i class="fas fa-envelope"></i>
//               </div>
//               <div class="info-text">
//                 <h3>Email</h3>
//                 <p>pujakhabi78@gmail.com</p>
//               </div>
//             </div>

//             <div class="info-card">
//               <div class="info-icon">
//                 <i class="fas fa-phone"></i>
//               </div>
//               <div class="info-text">
//                 <h3>Phone</h3>
//                 <p>+977 9845347541</p>
//               </div>
//             </div>

//             <div class="info-card">
//               <div class="info-icon">
//                 <i class="fas fa-map-marker-alt"></i>
//               </div>
//               <div class="info-text">
//                 <h3>Location</h3>
//                 <p>Kathmandu, Nepal</p>
//               </div>
//             </div>

//             <div class="social-links">
//               <a href="#">
//                 <i class="fab fa-github"></i>
//               </a>
//               <a href="#">
//                 <i class="fab fa-linkedin-in"></i>
//               </a>
//               <a href="#">
//                 <i class="fab fa-twitter"></i>
//               </a>
//               <a href="#">
//                 <i class="fab fa-instagram"></i>
//               </a>
//             </div>
//           </div>

//           <div class="contact-form">
//             <form>
//               <div class="form-group">
//                 <label for="name">Name</label>
//                 <input
//                   type="text"
//                   id="name"
//                   class="form-control"
//                   placeholder="Your Name"
//                 />
//               </div>

//               <div class="form-group">
//                 <label for="email">Email</label>
//                 <input
//                   type="email"
//                   id="email"
//                   class="form-control"
//                   placeholder="Your Email"
//                 />
//               </div>

//               <div class="form-group">
//                 <label for="subject">Subject</label>
//                 <input
//                   type="text"
//                   id="subject"
//                   class="form-control"
//                   placeholder="Subject"
//                 />
//               </div>

//               <div class="form-group">
//                 <label for="message">Message</label>
//                 <textarea
//                   id="message"
//                   class="form-control"
//                   placeholder="Your Message"
//                 ></textarea>
//               </div>

//               <button type="submit" class="btn">
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thank you for contacting us!", {
      position: "top-center",
      autoClose: 3000,
    });
    e.target.reset();
  };

  return (
    <section id="contact">
      <div class="container">
        <div class="section-title">
          <h2>Contact Me</h2>
        </div>
        <div class="contact-container">
          <div class="contact-info">
            <div class="info-card">
              <div class="info-icon">
                <i class="fas fa-envelope"></i>
              </div>
              <div class="info-text">
                <h3>Email</h3>
                <p>pujakhabi78@gmail.com</p>
              </div>
            </div>

            <div class="info-card">
              <div class="info-icon">
                <i class="fas fa-phone"></i>
              </div>
              <div class="info-text">
                <h3>Phone</h3>
                <p>+977 9845347541</p>
              </div>
            </div>

            <div class="info-card">
              <div class="info-icon">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div class="info-text">
                <h3>Location</h3>
                <p>Kathmandu, Nepal</p>
              </div>
            </div>

            <div class="social-links">
              <a href="#">
                <i class="fab fa-github"></i>
              </a>
              <a href="#">
                <i class="fab fa-linkedin-in"></i>
              </a>
              <a href="#">
                <i class="fab fa-twitter"></i>
              </a>
              <a href="#">
                <i class="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div class="contact-form">
            <form onSubmit={handleSubmit}>
              <div class="form-group">
                <label for="name">Name</label>
                <input
                  type="text"
                  id="name"
                  class="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input
                  type="email"
                  id="email"
                  class="form-control"
                  placeholder="Your Email"
                  required
                />
              </div>

              <div class="form-group">
                <label for="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  class="form-control"
                  placeholder="Subject"
                />
              </div>

              <div class="form-group">
                <label for="message">Message</label>
                <textarea
                  id="message"
                  class="form-control"
                  placeholder="Your Message"
                  required
                ></textarea>
              </div>

              <button type="submit" class="btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Contact;
