import "./About.css";

const aboutImage = `${import.meta.env.BASE_URL}me.jpg`;

function About() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src={aboutImage}
            alt="張沛桓"
            className="about-photo"
          />
        </div>

        <div className="about-content">
          <h1 className="about-title">關於我</h1>

          <p className="about-text">
            你好，我是張沛桓，畢業於逢甲大學資訊工程學系，並曾赴美國舊金山州立大學參與 2+2 學程，取得資訊工程學位。
            在大學期間，我主要接觸程式設計與 Web 應用程式開發，也參與過不同類型的專案，累積了前端開發、資料庫應用及團隊合作的經驗。
          </p>

          <p className="about-text">
            我具備 HTML、CSS、JavaScript、React、Vue、PHP 與 MySQL 等技術基礎；曾參與校園資訊平台與多人連線遊戲專案，負責前端介面與功能開發，並與後端成員共同規劃系統流程及資料串接。
          </p>

          <p className="about-text">
            在開發過程中，我重視使用者需求、程式邏輯與系統穩定性，也習慣透過測試與除錯解決問題。除了程式開發，我也願意撰寫技術文件及使用說明，協助系統維護與使用者操作。
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;
