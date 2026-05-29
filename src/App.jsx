import React from 'react'
import Card from './components/card';


const App =()=>{

  const jobOpenings = [
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2sSeQqjaUTuZ3gRgkKjidpaipF_l6s72lBw&s",
    nameofcompany: "Google",
    dateposted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/02/Apple-Logo-500x281.png",
    nameofcompany: "Apple",
    dateposted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
    nameofcompany: "Netflix",
    dateposted: "1 day ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    nameofcompany: "Amazon",
    dateposted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrppB3mWV5QdrddW0FK-KWznGuY7CULCjcMw&s",
    nameofcompany: "Meta",
    dateposted: "6 days ago",
    post: "Backend Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?_=20210729021049",
    nameofcompany: "Microsoft",
    dateposted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/56/3a/a2/563aa2189ef92dc242a7db5b91078804.jpg",
    nameofcompany: "Adobe",
    dateposted: "7 days ago",
    post: "Product Designer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlJIOGtHi6yLhWs9gI0Bz1T83KoUzuqCQ7IQ&s",
    nameofcompany: "Uber",
    dateposted: "8 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$40/hr",
    location: "Kolkata, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/042/148/631/non_2x/spotify-logo-spotify-social-media-icon-free-png.png",
    nameofcompany: "Spotify",
    dateposted: "2 days ago",
    post: "Mobile App Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Remote, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Hv13VXmcahTz2xSPYrrt304ryvucPhA6UA&s",
    nameofcompany: "Intel",
    dateposted: "9 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Gurgaon, India"
  }
];
// console.log(jobOpenings);
return(
  <div className='parent'>
  
 {jobOpenings.map(function(elem){
 return <Card company={elem.nameofcompany} post={elem.post} logo={elem.brandLogo} date={elem.dateposted} tag1={elem.tag1}
 tag2={elem.tag2} pay={elem.pay} location={elem.location}/>

 })}
  </div>
);

}

export default App 