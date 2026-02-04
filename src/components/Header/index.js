import {Link, withRouter} from 'react-router-dom'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import NxtWatchContext from '../../context/NxtWatchContext'
import {
  HiSun,
  HiMoon,
  HiOutlineSearch,
  HiLogout,
} from 'react-icons/hi'

const lightThemeLogo = 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
const darkThemeLogo = 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
const profileImg = 'https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png'

class Header extends Component {
  static contextType = NxtWatchContext

  state = {showLogoutPopup: false}

  onClickLogout = () => {
    this.setState({showLogoutPopup: true})
  }

  onConfirmLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    this.setState({showLogoutPopup: false})
    history.replace('/login')
  }

  onCancelLogout = () => {
    this.setState({showLogoutPopup: false})
  }

  render() {
    const {darkTheme, toggleTheme, activeMenu} = this.context
    const {showLogoutPopup} = this.state
    const logoUrl = darkTheme ? darkThemeLogo : lightThemeLogo
    const themeIcon = darkTheme ? <HiSun /> : <HiMoon />

    return (
      <nav className={`header ${darkTheme ? 'dark' : ''}`} data-testid="header">
        <div className="logo-container">
          <Link to="/">
            <img src={logoUrl} alt="website logo" className="logo" />
          </Link>
        </div>
        <div className="search-container">
          <input type="search" className="search-input" placeholder="Search" />
          <button type="button" data-testid="searchButton" className="search-btn">
            <HiOutlineSearch size={20} />
          </button>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="theme-btn"
            data-testid="theme"
            onClick={toggleTheme}
          >
            {themeIcon}
          </button>
          <img src={profileImg} alt="profile" className="profile-img" />
          <button
            type="button"
            className="logout-btn"
            data-testid="logoutButton"
            onClick={this.onClickLogout}
          >
            Logout
          </button>
        </div>
        
        {showLogoutPopup && (
          <Popup
            open={showLogoutPopup}
            onClose={this.onCancelLogout}
            className="logout-popup"
          >
            <div className="logout-popup-content">
              <p>Are you sure, you want to logout</p>
              <div className="logout-buttons">
                <button type="button" onClick={this.onCancelLogout}>Cancel</button>
                <button type="button" onClick={this.onConfirmLogout}>Confirm</button>
              </div>
            </div>
          </Popup>
        )}
      </nav>
    )
  }
}

export default withRouter(Header)
