import { useState } from "react";
import "./Projects.css";

const baseUrl = import.meta.env.BASE_URL;

function Projects() {
  const eduGatorImages = [
    `${baseUrl}edugator/home.png`,
    `${baseUrl}edugator/sessions.png`,
    `${baseUrl}edugator/courses.png`,
    `${baseUrl}edugator/calendar.png`,
    `${baseUrl}edugator/inbox.png`,
  ];

  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = () => {
    setCurrentImage((prev) =>
      prev === eduGatorImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? eduGatorImages.length - 1 : prev - 1
    );
  };

  return (
    <section className="projects">
      <div className="projects-container">
        <h1 className="projects-title">My Projects</h1>

        {/* ================= EduGator ================= */}

        <div className="project-card">
          <div className="project-image">
            <img
              src={eduGatorImages[currentImage]}
              alt="EduGator"
              className="main-image"
            />

            <button
              className="left-btn"
              onClick={prevImage}
            >
              ❮
            </button>

            <button
              className="right-btn"
              onClick={nextImage}
            >
              ❯
            </button>

            <div className="dots">
              {eduGatorImages.map((image, index) => (
                <span
                  key={index}
                  className={
                    currentImage === index
                      ? "dot active-dot"
                      : "dot"
                  }
                  onClick={() => setCurrentImage(index)}
                ></span>
              ))}
            </div>
          </div>

          <div className="project-content">
            <h2>EduGator 校園網站</h2>

            <p>
              這是一個模擬校園資訊平台，提供教師搜尋、
              教師評價、登入系統、課程管理及個人資料管理等功能。
            </p>

            <p>
              我主要負責前端介面設計與功能開發，
              並與後端組員共同規劃網站流程及使用者體驗。
            </p>

            <h3>Tech Stack</h3>

            <div className="tech-list">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MySQL</span>
            </div>
          </div>
        </div>

        {/* ================= Rummy ================= */}

        <div className="project-card">
          <div className="project-image">
            <img
              src={`${baseUrl}rummy.png`}
              alt="Rummy"
              className="main-image"
            />
          </div>

          <div className="project-content">
            <h2>Rummy</h2>

            <p>
              這是一款線上多人對戰的金拉密紙牌遊戲，由 我和另外3個組員共同開發
              ，支援即時連線對戰、房間配對、遊戲內聊天室與帳號登入等功能。
            </p>

            <p>
              我在專案中負責前端介面設計與開發，主要工作內容包括：
              設計並實作遊戲主畫面，包括牌桌佈局、玩家手牌、抽牌堆與棄牌堆的視覺呈現，讓玩家能清楚掌握牌局狀態
              設計側邊聊天室 UI，讓玩家能在對戰過程中即時互動
              建立房間資訊列，顯示房號、目前回合狀態與離開房間等功能
            </p>

            <h3>Tech Stack</h3>

            <div className="tech-list">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>Python</span>
              <span>MySQL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
