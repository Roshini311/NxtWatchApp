import SavedVideosContext from '../SavedVideosContext'

import {
  SavedVideosContainer,
  ContentContainer,
  VideosList,
  VideoItem,
  NoVideosView,
} from './styledComponents'

const SavedVideos = () => (
  <SavedVideosContext.Consumer>
    {value => {
      const {savedVideos} = value

      const renderNoSavedVideos = () => (
        <NoVideosView>
          <h1>No saved videos found</h1>
          <p>You can save your videos while watching them</p>
        </NoVideosView>
      )

      const renderSavedVideos = () => (
        <VideosList>
          {savedVideos.map(each => (
            <VideoItem key={each.id}>
              <img src={each.thumbnailUrl} alt="video thumbnail" />
              <p>{each.title}</p>
              <p>{each.viewCount} views</p>
            </VideoItem>
          ))}
        </VideosList>
      )

      return (
        <SavedVideosContainer data-testid="savedVideos">
          <ContentContainer>
            {savedVideos.length === 0
              ? renderNoSavedVideos()
              : renderSavedVideos()}
          </ContentContainer>
        </SavedVideosContainer>
      )
    }}
  </SavedVideosContext.Consumer>
)

export default SavedVideos
