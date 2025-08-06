import React from 'react'
import Card from './Card';
import { useState } from 'react';  

const Cards = (props) => {
  let courses = props.courses; 
   let category = props.category; 
  const [likedCourses, setLikedCourses] = useState([]);
  if (!courses) return null;

  function getCourses(){
    let allCourses = [];
    if(category === "All"){
    Object.values(courses).forEach(array => {
      array.forEach(courseData => {
        allCourses.push(courseData);
      })
    });
    }
    else if (category === "Liked") {
      Object.values(courses).forEach(array => {
        array.forEach(courseData => {
          if (likedCourses.includes(courseData.id)) {
            allCourses.push(courseData);
          }
        });
      });
    }     
    else{
      allCourses = courses[category] || [];
    }
       return allCourses;
    }
   
  
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {
        getCourses().map( (course) => (
          <Card key={course.id} course = {course} likedCourses={likedCourses} setLikedCourses={setLikedCourses}/>
        ))
      }
    </div>
  )
}

export default Cards