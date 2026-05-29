import { react } from 'react'
import {Bookmark}from 'lucide-react'

const Card = (Props) => {
  return (
    <div>
       <div className='card'>
    <div className="top">
      <img src={Props.logo} alt="" />
      <button >Save <Bookmark  size={12}/></button> 
    </div>

    <div className="center">
    <h3>{Props.company} <span>{Props.date}</span></h3>
    <h2>{Props.post}</h2>
    
    <div className='tag'><h4>{Props.tag1} </h4>
    <h4>{Props.tag2}</h4></div>
    </div>

    <div className="bottom">
     
    <div>
      <h3>{Props.pay}</h3>
     <p>{Props.location}</p>

     </div>

     <div>
      <button>Apply Now</button>
     </div>
     </div>
     
    
   </div>
    </div>
  );
};

export default Card;