import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import "./styles.css";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebaseConfig";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    number: "",
    email: "",
    message: "",
  });
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      alert("Right-click is disabled on this site.");
    };

    const handleKeyDown = (e) => {

      if (e.key === "F12") {
        e.preventDefault();
        alert("Inspect Element is disabled.");
      }
      
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "i") {
        e.preventDefault();
        alert("Developer Tools are disabled.");
      }
      
      if (e.ctrlKey && e.key.toLowerCase() === "u") {
        e.preventDefault();
        alert("Viewing page source is disabled.");
      }
      
      if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        alert("Copying content is disabled.");
      }
      
      if (e.ctrlKey && e.key.toLowerCase() === "v") {
        e.preventDefault();
        alert("Pasting is disabled.");
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);




  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "messages"), formData);
      alert("✅ Message sent successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        number: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error("Error sending message:", err);
      alert("❌ Failed to send message. Try again later.");
    }
  };

  return (
    <div className="app-container">
      <Navbar />

      
      <div className="intro-section" id="home">
        
        <div className="text-content">
          <div className="img-column2">
            <img src="/assets/owl 1.png" alt="Mobile Phones Displaying App" />
          </div>

          <div className="heading-group">
            <h1 className="welcome-heading">WELCOME TO</h1>
            <div className="hilingo-logo">
              <img src="/assets/hilingoo.png" alt="Hilingoo Logo" />
            </div>
          </div>

          <p className="learn">LEARN HILIGAYNON</p>


          <div>
            <p className="every">
              —every <span className="highlight-phrase highlight-1">word you learn</span>
              <br />
              <span className="highlight-phrase highlight-2">opens new doors!</span>
            </p>
          </div>

          <a href="https://www.dropbox.com/scl/fi/d61we1c3xprql6da8p4dx/app-release.apk?rlkey=qoimixnkt9zkjtd4742vzdvcy&st=twnc76e4&dl=1" className="dlbut1">
            DOWNLOAD NOW
          </a>
        </div>

        <div className="img-column">
          <img src="/assets/allcp.png" alt="Mobile Phones Displaying App" />
        </div>
      </div>

      
      <section id="features" className="section">
        <div className="container">
          <p className="features1">Features</p>
          <p className="features2">that makes our app different</p>
        </div>

        <div className="img-column3">
          <img src="/assets/selpon1.png" alt="Hilingoo Logo" />
        </div>

        <div className="border4">
          <p></p>
          <p className="textt">Speech-to-text</p>
          <p className="textt2">
            Hilingo lets users speak in Hiligaynon and instantly translates their words to English for a
           smooth, natural learning experience.
          </p>

          <div className="blue-circle"></div>
          <div className="img-column4">
            <img src="/assets/mike.png" alt="Hilingoo Logo" />
          </div>

          <div className="blue-circle2"></div>
          <div className="img-column5">
            <img src="/assets/chat1.png" alt="Hilingoo Logo" />
          </div>

          <div className="blue-circle3"></div>
          <div className="img-column6">
            <img src="/assets/idea1.png" alt="Hilingoo Logo" />
          </div>

          <div className="blue-circle4"></div>
          <div className="img-column7">
            <img src="/assets/sett.png" alt="Hilingoo Logo" />
          </div>

          <p className="textt3">Speak Freely, Learn Deeply</p>
          <p className="textt4">
            Enjoy offline access to essential phrases while exploring the meaning behind every expression, culture, context, and connection.
          </p>

          <p className="textt5">Focused on Hiligaynon</p>
          <p className="textt6">
            Hilingo focuses on regional Philippine languages like Hiligaynon, promoting and preserving local culture
            beyond major language translations.
          </p>

          <p className="textt7">Interactive Learning<br /> Tools</p>
          <p className="textt8">
            Hilingo uses flashcards, quizzes, and picture-based learning to help users easily remember words through
            visual and interactive practice.
          </p>

          <p className="textt9">NO MORE POINTING!</p>
          <p className="textt10">Order food, find directions, and chat easily. Our reliable (85−90% accurate) speech-to-text feature understands what you mean.
</p>
          <p className="textt11">(Note: Speech-to-text features require an active internet connection.)</p>
        </div>
      </section>

      
      <section id="about-hilingo" className="section">
        <div className="container2">
          <p className="about1">Behind the Screens: Our Finding</p>
          <p className="about2">Vision</p>
          <p className="about3">
            Discover the ideas and passion that inspired our team to create Hilingo, making Hiligaynon learning accessible and fun for everyone.
          </p>
        </div>

        <div className="border5">
          <p className="about4">Why Hilingo exists?</p>
          <p className="about5">
            Hilingo was created to make learning Hiligaynon fun, easy, and interactive. We noticed that there isn't a
            dedicated app that truly focuses on helping people learn Hiligaynon in an engaging way. While tools like
            Google Translate exist, they often feel impersonal and limited, just plain text without any sense of culture
            or connection. <br />
            <br />
            That's why we built Hilingo, not just as a learning platform but as a way to connect people through
            language. This project also strengthened our friendship as a team, as we worked together to share our
            culture and make learning Hiligaynon more enjoyable for everyone.
          </p>
        </div>

        <div className="border6">
          <p className="about6">Value Proposition</p>
          <p className="about7">
            Hilingo aims to preserve and promote the Hiligaynon language by making learning enjoyable, interactive, and
            accessible to everyone. We envision a world where people can easily connect with the Hiligaynon culture
            through fun and meaningful learning experiences.
          </p>
        </div>

        <div className="border7">
          <p className="about8">What makes Hilingo different?</p>
          <p className="about9">
            There's no other app quite like Hilingo. It's the first of its kind to make learning Hiligaynon fun,
            meaningful, and accessible.
            <br />
            <br />
            Beyond translations and phrases, Hilingo also lets users discover the rich history, culture, and traditions
            of Iloilo and the Hiligaynon people, helping preserve and promote local heritage while making learning more
            interactive and enjoyable.
            <br />
            <br />
            With features like flashcards, voice recognition, and fun quizzes, Hilingo turns language learning into an
            experience that connects people to both the words and the world behind them.
          </p>
        </div>

        <div className="target">
          <p className="about10">Target Audience</p>
        </div>

        <div className="about-row">
          <div className="about-item">
            <img src="/assets/icon1.png" alt="Icon 1" className="about-icon" />
            <p className="text1">Tourism and <br />Cultural Exchange</p>
          </div>

          <div className="about-item">
            <img src="/assets/icon2.png" alt="Icon 2" className="about-icon" />
            <p className="text2">Language Learners<br />and Non-Native Speakers</p>
          </div>

          <div className="about-item">
            <img src="/assets/icon3.png" alt="Icon 3" className="about-icon" />
            <p className="text3">Educational Institutions<br />and Teachers</p>
          </div>

          <div className="about-item">
            <img src="/assets/icon4.png" alt="Icon 4" className="about-icon" />
            <p className="text4">Hiligaynon-Speaking<br />Community</p>
          </div>

          <div className="about-item">
            <img src="/assets/icon5.png" alt="Icon 5" className="about-icon" />
            <p className="text5">Researchers and Developers</p>
          </div>
        </div>
      </section>

      
      <section id="about-us" className="section">
        <div className="container3">
          <p className="featuress1">MEET OUR</p>
          <p className="featuress2">TEAM</p>
          <p className="aboutus1">
            Get to know the creative minds who built Hilingo and made learning Hiligaynon easier and more enjoyable!
          </p>
        </div>

        <div className="team1">
          <p className="picpic"></p>
        </div>

        <div className="team2">
          <img src="/assets/teamta.jpg" alt="Hilingoo Logo" />
        </div>

        <div className="team-grid">
    <div className="team-member">
      <div className="team-box">
        <img src="/assets/member1.png" alt="Gie Mil Baltazar" />
      </div>
      <p className="team-name">GIE MIL BALTAZAR</p>
      <p className="team-role">Team Leader</p>
      <p className="team-desc">
        Gie guides our team with care and dedication, making sure every project is completed well and meets its goals.
        He works closely with the team, using his creativity and focus to turn ideas into real, working projects that
        the team can be proud of.
      </p>
    </div>

    <div className="team-member">
      <div className="team-box">
        <img src="/assets/member2.png" alt="Hannah May Sotela" />
      </div>
      <p className="team-name">HANNAH MAY SOTELA</p>
      <p className="team-role">Developer</p>
      <p className="team-desc">
        Hannah designs and develops features that make our projects run smoothly. With her expertise in coding and
        problem-solving, she turns complex ideas into reliable and user-friendly digital experiences.
      </p>
    </div>

    <div className="team-member">
      <div className="team-box">
        <img src="/assets/member3.png" alt="Vince Elly Valiente" />
      </div>
      <p className="team-name">VINCE ELLY VALIENTE</p>
      <p className="team-role">Developer</p>
      <p className="team-desc">
        Vince writes and improves code to help build our projects. He works closely with the team to make sure every
        feature works properly and runs smoothly, solving problems along the way to keep everything on track.
      </p>
    </div>

    <div className="team-member">
      <div className="team-box">
        <img src="/assets/member4.png" alt="Rogell Yevgeny Sulivan" />
      </div>
      <p className="team-name">ROGELL YEVGENY SULIVAN</p>
      <p className="team-role">Researcher / Writer</p>
      <p className="team-desc">
        Rogell carefully researches every topic and turns his findings into clear and useful content. He makes sure
        that all the information in our projects is accurate, easy to understand, and helps the team make informed
        decisions.
      </p>
    </div>

    <div className="team-member">
      <div className="team-box">
        <img src="/assets/member5.png" alt="Stephen Jayona" />
      </div>
      <p className="team-name">STEPHEN JAYONA</p>
      <p className="team-role">Documentation Specialist</p>
      <p className="team-desc">
        Stephen is responsible for keeping all project documents organized and updated. He carefully records every
        detail and makes sure the team has easy access to the information they need to complete their work accurately
        and on time.
      </p>
    </div>
  </div>
      </section>

      
      <section id="contact" className="section">
        <div className="container4">
          <p className="con1">Steps to</p>
          <p className="con2">Download</p>
          <p className="con3">and</p>
          <p className="con4">Install</p>
          <p className="con5">Hilingo App</p>
        </div>

        <div className="circle-container">
          {[
            "Open your camera and scan the QR code.",
            "Click the link that appears.",
            "Go to Settings → Apps.",
            "Tap the three dots in the upper-right corner.",
            "Select Special access → Install unknown apps.",
            "Enable permission for apps like My Files, Chrome, or any browser.",
            "Open My Files and go to Recent files.",
            "Tap Hilingo.apk to install the app.",
            "Enjoy learning Hiligaynon!",
          ].map((step, i) => (
            <div className="circle-row" key={i}>
              <img src="./assets/eclipse1.png" alt="ring" className="ring" />
              <div className="number-circle">{i + 1}</div>
              <span className="step-text">{step}</span>
            </div>
          ))}

          <div className="qr-section">
            <a href="./assets/qrcode.png" download>
              <img src="./assets/qrcode.png" alt="QR Code" className="qr-code" />
            </a>
            <p className="qr-text">Scan or Download the QR Code</p>
            <a href="https://www.dropbox.com/scl/fi/2kjm7q7p551th0z2c53cd/HILINGO-USER-MANUAL.pdf?rlkey=sca4qt7ewk48y0c9cx6cvj297&st=7e7bvy5a&dl=0" className="dlbut2">
            Download User Manual</a>
          </div>
        </div>
      </section>

      
      <section id="download" className="section">
        <div className="container5">
          <p className="us1">Contact</p>
          <p className="us2">Us</p>
        </div>

        <p className="us3">
          Have questions, feedback, or suggestions? We’d love to hear from you! Reach out to the Hilingo team and let’s work together to make learning Hiligaynon even better.
        </p>

        <p className="us4">Fill in the form or drop an email</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="firstName"
              placeholder="Your Name"
              className="form-input"
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="form-input"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="phone-input">
              <span className="country-code">+63</span>
              <input
                type="text"
                name="number"
                placeholder="Number"
                className="form-input number-input"
                value={formData.number}
                onChange={handleChange}
              />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            placeholder="How can we help?"
            className="form-textarea"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="send-btn">
            Send your message
          </button>
        </form>

      <div className="gm-container">
  <div className="gm">
    <img src="../assets/gmail1.png" alt="Gmail"></img>
    <span className="gm-text">HilingoDevs@gmail.com</span>
  </div>

  <div className="gm1">
    <img src="../assets/call1.png" alt="Phone"></img>
    <span className="gm-text1">+639309979826</span>
  </div>

  <div className="gm2">
    <img src="../assets/fb1.png" alt="Location"></img>
    <span className="gm-text2">HilingoDevs</span>
  </div>
</div>



      </section>
    </div>
  );
}

export default App;
