import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

const LoaderView = () => (
  <div data-testid="loader">
    <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
  </div>
)

export default LoaderView
