// import React from "react";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import { apiUrl,filterData } from "./data";
import { useEffect, useState } from "react";
import Spinner from "./components/Spinner";
import {toast} from "react-toastify"; 
// import { useState } from "react";

const App = () => {
  const [courses, setCourses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);
  const [likedCourses, setLikedCourses] = useState([]);

  
  async function fetchData(){
    setLoading(true);
    try{
      let response = await fetch(apiUrl);
      let output = await response.json();
      setCourses(output.data)
    }
    catch(error){
      toString.error("Network Problem")
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchData();
  },[])
      function getLikedCourses() {
    const allCourses = [];

    if (!courses) return [];

    Object.values(courses).forEach(array => {
      array.forEach(course => {
        if (likedCourses.includes(course.id)) {
          allCourses.push(course);
        }
      });
    });

    return allCourses;
  }
  return (
    <div className="min-h-screen flex flex-col">
      <div>
        <Navbar />
      </div>
      <div className="bg-bgDark2 min-h-screen flex-1">
        <div>
        <Filter 
        filterData={filterData} 
        category = {category}
        setCategory={setCategory}/>
      </div>
      <div className="w-11/12 max-w-[1200px] 
        mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
        {
          loading ? (<Spinner/>) : (<Cards courses={courses} category ={category} setLikedCourses={setLikedCourses}/>)
        }
      </div>
      </div>
      
    </div>
  )
};

export default App;
