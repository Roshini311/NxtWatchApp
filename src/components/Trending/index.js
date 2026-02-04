import {Component} from 'react'
import Cookies from 'js-cookie'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import {
  TrendingContainer,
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

class Trending extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videosList: [],
  }

  componentDidMount() {
    this.getTrendingVideos()
  }

  getTrendingVideos = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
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
    <FailureView retry={this.getTrendingVideos} />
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

  renderTrendingView = () => {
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
      <TrendingContainer data-testid="trending">
        <ContentContainer>
          {this.renderTrendingView()}
        </ContentContainer>
      </TrendingContainer>
    )
  }
}

export default Trending
