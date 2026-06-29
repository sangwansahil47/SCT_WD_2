import './lap.css'

const Lap = props => {
  const {lapItem} = props
  const formatTime = value => {
    const minutes = Math.floor(value / 60)
    const seconds = value % 60

    return `${minutes < 10 ? '0' : ''}${minutes}:${
      seconds < 10 ? '0' : ''
    }${seconds}`
  }
  return (
    <div className="lap-content">
      <p className="text">{lapItem.lap}</p>
      <p className="text">{formatTime(lapItem.curTime)}</p>
      <p className="text">{formatTime(lapItem.totalTime)}</p>
    </div>
  )
}

export default Lap
