import {Component} from 'react' // or functional with hooks
import {withRouter} from 'react-router-dom' // or useNavigate
import Cookies from 'js-cookie'
import {AiOutlineEye, AiOutlineEyeInvisible} from 'react-icons/ai' // or styled icons

const apiUrl = 'https://apis.ccbp.in/login'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showPassword: false,
    errorMsg: '',
    isLoading: false
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value, errorMsg: ''})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value, errorMsg: ''})
  }

  toggleShowPassword = () => {
    this.setState(prevState => ({showPassword: !prevState.showPassword}))
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    this.setState({isLoading: true})
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    this.setState({isLoading: false})
    if (response.ok === true) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      const {history} = this.props
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  renderUsername = () => {
    const {theme} = this.props // from context
    return (
      <div className={`input-container ${theme}`}>
        <label htmlFor="username" className="label">
          Username
        </label>
        <input
          type="text"
          id="username"
          className="username-input-field"
          placeholder="Username"
          onChange={this.onChangeUsername}
          value={this.state.username}
        />
      </div>
    )
  }

  renderPassword = () => {
    const {theme} = this.props
    const {showPassword} = this.state
    return (
      <div className={`input-container ${theme}`}>
        <label htmlFor="password" className="label">
          Password
        </label>
        <input
          type={showPassword ? 'text' : 'password'}
          id="password"
          className="password-input-field"
          placeholder="Password"
          onChange={this.onChangePassword}
          value={this.state.password}
        />
        <button
          type="button"
          className="show-password-btn"
          onClick={this.toggleShowPassword}
          data-testid="showPasswordBtn"
        >
          {showPassword ? (
            <AiOutlineEyeInvisible size={20} />
          ) : (
            <AiOutlineEye size={20} />
          )}
        </button>
      </div>
    )
  }

  render() {
    const {theme} = this.props
    const {errorMsg, isLoading} = this.state
    return (
      <div className={`login-page-bg ${theme}`}>
        <div className={`login-card-container ${theme}`}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png" // switch by theme
            className="login-website-logo"
            alt="website logo"
          />
          <form className="form-container" onSubmit={this.onSubmitForm}>
            {this.renderUsername()}
            {this.renderPassword()}
            <button
              type="submit"
              className={`login-button ${theme}`}
              data-testid="loginButton"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
            {errorMsg !== '' && (
              <p className={`error-msg ${theme}`} data-testid="failureMessage">
                {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    )
  }
}

export default withRouter(Login)
