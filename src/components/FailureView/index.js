import {FailureContainer} from './styledComponents'

const FailureView = props => {
  const {retry} = props

  return (
    <FailureContainer>
      <h1>Oops! Something went wrong</h1>
      <button type="button" onClick={retry}>
        Retry
      </button>
    </FailureContainer>
  )
}

export default FailureView
