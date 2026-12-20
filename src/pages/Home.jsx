import { Link } from "react-router";
import "./Home.css";

const profileImage = `${import.meta.env.BASE_URL}me.png`;

function Home() {
  return (
    <section className="home">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-intro">Hello, I'm</p>

          <h1 className="hero-title">張沛桓 Hardy Chang</h1>

          <h2 className="hero-role">Full-Stack Developer</h2>

          <p className="hero-description">
            專注於 Web 應用系統開發，具備前端介面設計、後端資料串接及資料庫應用的基礎經驗。期望運用資訊工程專業，開發穩定、易用且符合使用者需求的系統。
          </p>
          
        </div>

        <div className="hero-image-container">
          <img
            className="hero-image"
            src={profileImage}
            alt="張沛桓 Hardy Chang"
          />
        </div>
      </div>
    </section>
  );
}

export default Home;
