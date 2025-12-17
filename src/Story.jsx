import React,{useState,useEffect} from 'react'
import { useNavigate } from 'react-router-dom';

function Story() {
  const [stories,setStories]=useState([]);
  const navigate=useNavigate();
  const tot = stories.length;

useEffect(()=>
{
  fetch('http://localhost:3000/stories').
  then((data)=>data.json()).
  then(data=>setStories(data)).
  catch(err=>console.log(err))
},[]);

  return (
    <div className='story d-flex'>
     
      {stories.length>0?(
          stories.map((story)=>
        (<div key={story.id} className='mx-1' onClick={() => navigate(`/story/${story.id}/${tot}`)}>
          <div className='gradient-border'>
                       <img className="story-dp rounded-circle" src={story.user.profile_pic}></img>

            </div>
           <p className='text-truncate' style={{width:"50px"}}>{story.user.username}</p>
        </div>)
          )
        ):(
        <p>loading</p>
      )
      }
    </div>
  )
}

export default Story