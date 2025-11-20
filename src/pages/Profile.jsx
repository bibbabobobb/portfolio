function Profile() {
  return (
    <div className="profile-page">
      {/* HEADER: PHOTO & NAME */}
      <header className="profile-header glass-card">
        <img
          src="https://i.imgur.com/DaOyiMg.jpeg"
          alt="Profile Photo"
          className="profile-photo"
        />
        <h1>Barrye Brooklyn Lie</h1>
        <p className="subtitle">High School Student | Grade 11</p>
      </header>

      {/* MAIN CONTENT */}
      <div className="profile-content">
        <section className="glass-card">
          <h2>Personal Information</h2>
          <div className="info-grid">
            <p><strong>Student ID:</strong> 421220017</p>
            <p><strong>Date of Birth:</strong> 22 April 2010</p>
            <p><strong>Place of Birth:</strong> Samarinda</p>
            <p><strong>Gender:</strong> Male</p>
            <p><strong>Religion:</strong> Christian</p>
            <p><strong>Address:</strong> Jl. Alaya Hijau, Sungai Pinang Dalam, Kota Samarinda</p>
            <p><strong>Hobbies:</strong> Playing games</p>
          </div>
        </section>

        <section className="glass-card">
          <h2>Education</h2>
          <div className="info-grid">
            <p><strong>School:</strong> SMA Citra Kasih Samarinda</p>
            <p><strong>Grade:</strong> 11B</p>
            <p><strong>Extracurricular:</strong> Band Club</p>
          </div>
        </section>

        <section className="glass-card">
          <h2>Skills</h2>
          <div className="skills">
            <span>Problem Solving</span>
            <span>Mathematics</span>
            <span>English</span>
            <span>Guitar</span>
          </div>
        </section>

        <section className="glass-card">
          <h2>Contact</h2>
          <p><strong>Email:</strong> barrye.lie@student.citrakasih.sch.id</p>
          <p><strong>Instagram:</strong> @liebarrye</p>
          <p><strong>Phone Number:</strong> +62-815-4505-0868</p>
        </section>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');

        /* BACKGROUND */
        .profile-page {
          min-height: 100vh;
          background: url("https://i.imgur.com/mOqKX6n.jpeg")
              no-repeat center center fixed;
          background-size: cover;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 50px 20px;
          font-family: 'Montserrat', sans-serif;
          color: #111;
        }

        /* GLASS CARD STYLE */
        .glass-card {
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 16px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .glass-card:hover {
          transform: scale(1.02);
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.3);
        }

        /* HEADER */
        .profile-header {
          text-align: center;
          padding: 40px;
          width: 100%;
          max-width: 400px;
          color: #000;
          margin-bottom: 40px;
        }

        .profile-photo {
          width: 140px;
          height: 140px;
          border-radius: 12px; 
          border: 3px solid #000;
          object-fit: cover;
          margin-bottom: 15px;
          transition: transform 0.4s ease;
        }

        .profile-photo:hover {
          transform: scale(1.05);
        }

        .profile-header h1 {
          font-size: 30px;
          margin: 10px 0 5px 0;
          font-weight: 1000;
          letter-spacing: 0.5px;
        }

        .subtitle {
          font-weight: 400;
          color: #222;
          opacity: 0.85;
        }

        /* CONTENT AREA */
        .profile-content {
          width: 100%;
          max-width: 850px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        section.glass-card {
          padding: 25px 30px;
        }

        section h2 {
          margin-top: -2px;
          color: #000;
          border-bottom: 2px solid rgba(0, 0, 0, 0.1);
          padding-bottom: 6px;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .info-grid p {
          margin: 8px 0;
          color: #111;
          font-size: 15px;
        }

        .info-grid strong {
          color: #000;
          font-weight: 600;
        }

        /* SKILLS */
        .skills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skills span {
          background: #000;
          color: #fff;
          padding: 9px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.3px;
          border: 1px solid #000;
          transition: all 0.3s ease;
        }

        .skills span:hover {
          background: #1a1a1a;
          transform: scale(1.05);
        }

      `}</style>
    </div>
  );
}

export default Profile;
