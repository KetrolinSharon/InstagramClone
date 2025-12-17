import React,{useState,useEffect} from 'react'
import { Link, useParams ,useNavigate} from 'react-router-dom'

function Viewstory() {
    const {id,tot}=useParams();
    const [story,setStory]=useState(null);
    const navigate=useNavigate();
    useEffect(()=>{
       fetch(`http://localhost:3000/stories/${id}`).then(data=>data.json()).then(data=>setStory(data)).catch(err=>console.log(err))
    },[id]);
    if(id>tot || id<=0)
    {
      navigate('/');
    }
  return (
<div>
   {story ?<div className='d-flex justify-content-center align-items-center'>
    <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="bi bi-caret-left-square-fill"></i></Link>
    <img className='vh-100'src={story.image}></img>
    <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i class="bi bi-caret-right-square-fill"></i></Link>
    </div>:<p>loading</p>}
    </div>
  )
}

export default Viewstory