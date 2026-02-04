import {Switch, Route} from 'react-router-dom'
import {Component} from 'react'
import Login from './components/Login'
import Home from './components/Home'
import Header from './components/Header'
import Gaming from './components/Gaming'
import Trending from './components/Trending'
import SavedVideos from './components/SavedVideos'
import ProtectedRoute from './components/ProtectedRoute'
import VideoItemDetails from './components/VideoItemDetails'
import NotFound from './components/NotFound'
import NxtWatchContext from './context/NxtWatchContext'

class App extends Component {
  state = {
    activeMenu: 'HOME',
    darkTheme: false,
    savedVideosList: [],
    activeVideoCard: null
  }

  toggleTheme = () => {
    this.setState(prevState => ({darkTheme: !prevState.darkTheme}))
  }

  changeActiveMenu = menu => {
    this.setState({activeMenu: menu})
  }

  toggleSavedVideos = videoId => {
    this.setState(prevState => ({
      savedVideosList: prevState.savedVideosList.includes(videoId)
        ? prevState.savedVideosList.filter(id => id !== videoId)
        : [...prevState.savedVideosList, videoId],
    }))
  }

  render() {
    const {activeMenu, darkTheme, savedVideosList} = this.state
    return (
      <NxtWatchContext.Provider
        value={{
          activeMenu,
          changeActiveMenu: this.changeActiveMenu,
          darkTheme,
          toggleTheme: this.toggleTheme,
          savedVideosList,
          toggleSavedVideos: this.toggleSavedVideos,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <Route exact path="/" render={() => (
            <>
              <Header />
              <Home />
            </>
          )} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute path="/videos/:id" component={VideoItemDetails} />
          <Route component={NotFound} />
        </Switch>
      </NxtWatchContext.Provider>
    )
  }
}

export default App
