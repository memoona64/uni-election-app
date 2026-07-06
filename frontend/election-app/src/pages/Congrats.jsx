import React from 'react'
import {Link} from 'react-router-dom'

function Congrats() {
  return (
    <section className="congrats">
      <div className="container congrats__container">
        <h2>Thanks for your vote!</h2>
        <p>Your vote is now addedd to your candidats's vote count. you will be redirected shortly to see the result.</p>
        <Link to='/results' className='btn sm primary'>See Result</Link>
      </div>
    </section>
  )
}

export default Congrats