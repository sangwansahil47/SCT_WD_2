import {Component} from 'react'
import Lap from '../Lap'
import './index.css'

class Stopwatch extends Component {
  state = {time: 0, isRunning: false, lapList: [], previousLap: 0}

  setLap = () => {
    const {time, lapList, previousLap} = this.state
    const lapTime = time - previousLap
    const obj = {
      lap: `Lap${lapList.length + 1}`,
      curTime: lapTime,
      totalTime: time,
    }
    this.setState(prevState => ({
      lapList: [...prevState.lapList, obj],
      previousLap: time,
    }))
  }

  startTime = () => {
    const {isRunning} = this.state
    if (!isRunning) {
      this.timerId = setInterval(this.tick, 1000)
      this.setState({isRunning: true})
    }
  }

  stopTime = () => {
    const {isRunning} = this.state
    if (isRunning) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    }
  }

  resetTime = () => {
    clearInterval(this.timerId)
    this.setState({time: 0, isRunning: false, lapList: [], previousLap: 0})
  }

  tick = () => {
    this.setState(prevState => ({time: prevState.time + 1}))
  }

  render() {
    const {time, lapList} = this.state
    const minutes = Math.floor(time / 60)
    const seconds = time % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds
    return (
      <div className="outer-cont">
        <h1>Stopwatch</h1>
        <div className="inner-cont">
          <div className="stopwatch-cont mx">
            <div className="timer-cont">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
                className="stopwatch"
              />
              <p className="timer">Timer</p>
            </div>

            <h2>
              {formattedMinutes}:{formattedSeconds}
            </h2>
            <div className="btn-cont">
              <button
                type="button"
                className="btn btn1"
                onClick={this.startTime}
              >
                Start
              </button>
              <button
                type="button"
                className="btn btn2"
                onClick={this.stopTime}
              >
                Stop
              </button>
              <button
                type="button"
                className="btn btn3"
                onClick={this.resetTime}
              >
                Reset
              </button>
              <button type="button" className="btn btn4" onClick={this.setLap}>
                Lap
              </button>
            </div>
          </div>
          <div className="stopwatch-cont lap-outer-cont">
            <div className="lap-cont">
              <p className="lap-text">Lap</p>
              <p className="lap-text">Time</p>
              <p className="lap-text">TotalTime</p>
            </div>
            <div className="lap-context-cont">
              {lapList.map(each => (
                <Lap key={each.lap} lapItem={each} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
