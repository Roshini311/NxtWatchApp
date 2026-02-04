import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import NxtWatchContext from '../../context/NxtWatchContext'
import Loader from '../Loader'

class ProtectedRoute extends Component {
  static contextType = NxtWatchContext

  renderLoader = () => <Loader />

  renderFailureView = (path, history) => {
    const onRetry = () => history.replace(path)
    return (
      <div className="failure-view">
        <img src="https://assets.ccbp.in/frontend/react-js/failure-img.png" alt="failure view" />
        <p>We are having some trouble</p>
        <button type="button" onClick={onRetry}>Retry</button>
      </div>
    )
  }

  render() {
    const {component: Component, path, history} = this.props
    const jwtToken = Cookies.get('jwt_token')
    
    if (jwtToken === undefined) {
      history.replace('/login')
      return this.renderLoader()
    }
    return <Component />
  }
}

export default withRouter(ProtectedRoute)
