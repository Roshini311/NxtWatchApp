import {Component} from 'react'
import Cookies from 'js-cookie'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import {
  HomeContainer,
  ContentContainer,
  VideosList,
  VideoItem,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videosList: [],
  }

  componentDidMount() {
    this.getHomeVideos()
  }

  getHomeVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/all'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = data.videos.map(eachVideo => ({
        id: eachVideo.id,
        title: eachVideo.title,
        thumbnailUrl: eachVideo.thumbnail_url,
        viewCount: eachVideo.view_count,
      }))

      this.setState({
        videosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => <LoaderView />

  renderFailureView = () => (
    <FailureView retry={this.getHomeVideos} />
  )

  renderSuccessView = () => {
    const {videosList} = this.state

    return (
      <VideosList>
        {videosList.map(each => (
          <VideoItem key={each.id}>
            <img src={each.thumbnailUrl} alt="video thumbnail" />
            <p>{each.title}</p>
            <p>{each.viewCount} views</p>
          </VideoItem>
        ))}
      </VideosList>
    )
  }

  renderHomeView = () => {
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
      <HomeContainer data-testid="home">
        <ContentContainer>{this.renderHomeView()}</ContentContainer>
      </HomeContainer>
    )
  }
}

export default Home
