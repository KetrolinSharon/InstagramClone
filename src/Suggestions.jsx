import axios from 'axios';
import React, {useState,useEffect} from 'react'

function Suggestions() {
  const [profile,setProfile]=useState(null);
  const [suggestions,setsuggestions]=useState([]);
  useEffect(()=>{

    fetch('http://localhost:3000/profile').
    then(data=>data.json()).
    then(data=>setProfile(data))
    .catch((err)=>console.log(err))

    fetch('http://localhost:3000/suggestions').
    then(data=>data.json()).
    then(data=>setsuggestions(data))
    .catch((err)=>console.log(err))

  },[]);
  const handleFollow=async(id,username)=>
  {
axios.post('http://localhost:3000/followers',{"id":id,"username":username}).then(alert('Followed')).catch(err=>{console.log(err)})
  };
  return (
    <div>
      <div className='suggestion w-75 m-4'>
        {profile ?
          <div className='d-flex'>
            <img className='dp rounded-circle' src={profile.profile_pic}></img>
            <h5>{profile.username}</h5>
            <small className='ms-auto text-primary'>Switch</small>
          </div>
         :<p>loading</p>}

        <div className='d-flex'>
          <p>Suggested for you</p>
          <b className='ms-auto'>See All</b>
        </div>
{suggestions.length>0 ? (
                        <div>
                          {
                            suggestions.map(suggest=>
                            (
                                <div className="" key={suggest.id}>
                                   <div className='d-flex'>
                                        <img className='dp rounded-circle' src={suggest.profile_pic}></img>
                                        <h5>{suggest.username}</h5>
                                        <a className='text-primary ms-auto ' onClick={()=>{handleFollow(suggest.id,suggest.username)}}>Follow</a>
                                   </div> 
                                    <img  className='img'src={suggest.image}></img>        
                                </div>
                            ))
                          }
                        </div>
                    ):(
                        <div>
                             loading
                        </div>
                    )}



       </div>
    </div>
  )
}

export default Suggestions