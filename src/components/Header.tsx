import "./Header.css";
import { Bell, Search } from "lucide-react";

function Header() {
  return (
    <header className="header">

      <div className="header-left">
        <h1></h1>
      </div>

      <div className="header-right">

       
          

        <button className="notification-btn">
          <Bell size={20} />
          <span className="badge"></span>
        </button>

        <div className="profile">
          <div className="profile-image">
            S
          </div>

          <div>
            <h4>Shiva</h4>
            <p>Manager</p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Header;