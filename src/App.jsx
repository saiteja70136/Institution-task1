import { useState } from 'react'
import UserCard from './components/UserCard'
import './App.css'
import UserRegistration from './components/UserRegistration'
function App() {
  const [profile, showProfile] = useState(true)
  const[text,setText] = useState("Hide Profile")
  const profile_details={
    uname:"saiteja",
    age:"21",
    location:"hyderabad",
    avatar:"https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001877.png"
  }
  function changeState(){
    if(profile){
      showProfile(!profile)
      setText("Show Profile")
    }else{
      showProfile(!profile)
      setText("Hide Profile")
    }
  }
  return (
  
    <>
      {
       profile&&<UserCard details={profile_details}/>
      }
      <button onClick={changeState} className="buttonStyle">{text}</button>
      <UserRegistration />
    </>
  )
}

export default App
