import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'

import LoaderView from '../LoaderView'
import FailureView from '../FailureView'

import {
  VideoDetailsContainer,
  ContentContainer,
  Title,
  Description,
} from './styledComponents'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    videoDetails: {},
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getVideoDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params

    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok === true) {
      const updatedData = {
        id: data.video_details.id,
        title: data.video_details.title,
        description: data.video_details.description,
        videoUrl: data.video_details.video_url,
        viewCount: data.video_details.view_count,
      }

      this.setState({
        videoDetails: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderLoadingView = () => <LoaderView />

  renderFailureView = () => (
    <FailureView retry={this.getVideoDetails} />
  )

  renderSuccessView = () => {
    const {videoDetails} = this.state
    const {title, description, videoUrl, viewCount} = videoDetails

    return (
      <>
        <ReactPlayer
          url={videoUrl}
          controls
          width="100%"
          data-testid="videoPlayer"
        />
        <Title>{title}</Title>
        <p>{viewCount} views</p>
        <Description>{description}</Description>
      </>
    )
  }

  renderVideoDetails = () => {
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
      <VideoDetailsContainer data-testid="videoItemDetails">
        <ContentContainer>{this.renderVideoDetails()}</ContentContainer>
      </VideoDetailsContainer>
    )
  }
}

export default VideoItemDetails
