import React from 'react'
import Card from './coomponents/Card'

function App() {

  const posts = [
    {
      image: "https://images.unsplash.com/photo-1575936123452-b67c3203c357",
      time: "2 Days Ago",
      title: "Frontend Developer",
      description: "Working on React and building UI components.Working with AWS and Docker deployments.",
      reads: 12,
      views: 1500,
      comments: 30
    },
    {
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      time: "5 Days Ago",
      title: "Backend Developer",
      description: "Building APIs using Node.js and ExpressWorking with AWS and Docker deployments.",
      reads: 20,
      views: 2000,
      comments: 45
    },
    {
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
      time: "1 Week Ago",
      title: "Full Stack Developer",
      description: "Handling both frontend and backend tasks.Working with AWS and Docker deployments.",
      reads: 18,
      views: 1800,
      comments: 25
    },
    {
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      time: "3 Days Ago",
      title: "UI/UX Designer",
      description: "Designing clean and modern user interfaces.Working with AWS and Docker deployments.",
      reads: 10,
      views: 1200,
      comments: 20
    },
    {
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd",
      time: "Today",
      title: "Cloud Engineer",
      description: "Working with AWS and Docker deployments.Working with AWS and Docker deployments.",
      reads: 25,
      views: 2500,
      comments: 60
    }
  ];

  return (
    <div className="parent">
      {posts.map((elem, idx) => (
        <Card
          key={idx}
          image={elem.image}
          time={elem.time}
          title={elem.title}
          description={elem.description}
          reads={elem.reads}
          views={elem.views}
          comments={elem.comments}
        />
      ))}
    </div>
  )
}

export default App