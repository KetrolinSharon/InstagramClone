import React, { useState,useEffect } from 'react'
import axios from 'axios'

function Profile() {
    const [profile,setProfile]=useState(null);
    const [followers,setFollowers]=useState([]);
    const [unfollowed,setUnfollowed]=useState(0);
    useEffect(()=>
    {
        axios.get('http://localhost:3000/profile').then(data=>setProfile(data.data)).catch(err=>{console.log(err)})
        axios.get('http://localhost:3000/followers').then(data=>setFollowers(data.data)).catch(err=>{console.log(err)})
    },[unfollowed]);
    function HandleOnChange(e)
    {
        setProfile(prev=>(
            {
                ...prev,[e.target.name]:e.target.value
            }
        ))
    }
    const HandleUpdate=async()=>
    {
        axios.put('http://localhost:3000/profile',profile).then(console.log("updated")).catch(err=>{console.log(err)})
    }

    const HandleUnfollow=async(id)=>
    {
        axios.delete(`http://localhost:3000/followers/${id}`).then(alert("Unfollowed")).then(setUnfollowed(!unfollowed)).catch(err=>{console.log(err)})
    }
  return (
    <div className='m-5'>
       {profile?(<div>
        <img  className='profile rounded-circle'src={profile.profile_pic}></img>
<h5 >{profile.username}</h5>

<input type="text" value={profile.username} name="username" className='form-control my-4' onChange={HandleOnChange} ></input>
<input type="text" value={profile.profile_pic} name="profile_pic" className='form-control' onChange={HandleOnChange}></input>
<button onClick={HandleUpdate} className='btn btn-primary my-4'>Update</button>
       </div>):(<div>
        loading</div>)}

{followers.length>0?(
    followers.map(follower=>
    (
        <div key={follower.id} className='d-flex my-2'>
            {follower.username}
            <button className='btn btn-secondary ms-auto' onClick={()=>(HandleUnfollow(follower.id))}>UnFollow</button>
        </div>
    )
    )
):(<div> Loading Followers</div>)}
       
    </div>
  )
}

export default Profile