import React, { useEffect } from 'react'
import Image from '../assets/59516.jpg'
import {useNavigate} from 'react-router-dom'

function ErrorPage() {

  //redirect user to previous page
  // const navigate = useNavigate()
  // useEffect(()=> {
  //   setTimeout(()=>{
  //     navigate(-1)  
  //   },6000)
  // })


  return (
    <section className='errorPage'>
      <div className='errorPage_container'>
        <img src={Image} alt=""/>
        <p><strong>Page Not Found</strong></p>
      </div>

    </section>
  )
}

export default ErrorPage