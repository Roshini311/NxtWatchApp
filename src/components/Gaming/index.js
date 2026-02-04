import {Component} from 'react'
import Cookies from 'js-cookie'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import {
  GamingContainer,
  ContentContainer,
  GamesList,
  GameItem,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Gaming extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    gamesList: [],
  }

  componentDidMount() {
    this.getGamingVideos()
  }

  getGamingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = data.videos.map(eachGame => ({
        id: eachGame.id,
        title: eachGame.title,
        thumbnailUrl: eachGame.thumbnail_url,
        viewCount: eachGame.view_count,
      }))

      this.setState({
        gamesList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => <LoaderView />

  renderFailureView = () => (
    <FailureView retry={this.getGamingVideos} />
  )

  renderSuccessView = () => {
    const {gamesList} = this.state

    return (
      <GamesList>
        {gamesList.map(each => (
          <GameItem key={each.id}>
            <img src={each.thumbnailUrl} alt="video thumbnail" />
            <p>{each.title}</p>
            <p>{each.viewCount} views</p>
          </GameItem>
        ))}
      </GamesList>
    )
  }

  renderGamingView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <GamingContainer data-testid="gaming">
        <ContentContainer>
          {this.renderGamingView()}
        </ContentContainer>
      </GamingContainer>
    )
  }
}

export default Gaming
