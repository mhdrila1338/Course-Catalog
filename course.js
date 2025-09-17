const courses = [
    {
        title: "JavaScript",
        price: 1000,
        rating: 4.5,
        languages: ["Malayalam", "Tamil"],
        instructor: "Subin",
        contact: "99-233-34344"
    },
    {
        title: "Python",
        price: 1200,
        rating: 4.7,
        languages: ["English", "Malayalam"],
        instructor: "Rahul",
        contact: "88-122-45678"
    },
    {
        title: "React.js",
        price: 1500,
        rating: 4.8,
        languages: ["English", "Hindi"],
        instructor: "Anjali",
        contact: "77-345-98765"
    },
    {
        title: "Django",
        price: 1400,
        rating: 4.6,
        languages: ["English", "Tamil"],
        instructor: "Arun",
        contact: "66-111-22222"
    },
    {
        title: "HTML & CSS",
        price: 800,
        rating: 4.3,
        languages: ["Malayalam", "English"],
        instructor: "Nisha",
        contact: "55-333-44444"
    },
    {
        title: "Node.js",
        price: 1600,
        rating: 4.7,
        languages: ["English"],
        instructor: "Vijay",
        contact: "44-555-66666"
    },
    // New Courses Added 👇
    {
        title: "MongoDB",
        price: 1100,
        rating: 4.4,
        languages: ["English", "Hindi"],
        instructor: "Priya",
        contact: "33-222-77777"
    },
    {
        title: "Express.js",
        price: 1300,
        rating: 4.5,
        languages: ["English"],
        instructor: "Karthik",
        contact: "22-888-99999"
    },
    {
        title: "Angular",
        price: 1400,
        rating: 4.2,
        languages: ["English", "Tamil"],
        instructor: "Meena",
        contact: "11-222-33333"
    },
    {
        title: "Vue.js",
        price: 1350,
        rating: 4.3,
        languages: ["English"],
        instructor: "Ramesh",
        contact: "99-555-44444"
    },
    {
        title: "Flutter",
        price: 1500,
        rating: 4.6,
        languages: ["English", "Malayalam"],
        instructor: "Sneha",
        contact: "88-111-55555"
    },
    {
        title: "Machine Learning",
        price: 2000,
        rating: 4.9,
        languages: ["English"],
        instructor: "Dr. Kavya",
        contact: "77-444-22222"
    },
    {
        title: "Data Science",
        price: 2200,
        rating: 4.8,
        languages: ["English", "Hindi"],
        instructor: "Amit",
        contact: "66-777-88888"
    },
    {
        title: "Cyber Security",
        price: 1800,
        rating: 4.6,
        languages: ["English"],
        instructor: "Farhan",
        contact: "55-123-45678"
    },
    {
        title: "AWS Cloud",
        price: 2100,
        rating: 4.7,
        languages: ["English"],
        instructor: "Deepak",
        contact: "44-999-88888"
    }
];


function toUpperCase(title) {
    return (title.charAt(0).toUpperCase() + title.slice(1))

}

document.querySelector(".noCourses").innerHTML = courses.length

function displayCourses(courses) {
    const course_container = document.querySelector("#Course-container")
    course_container.innerHTML =""
    courses.forEach((Courses) => {
        const courseUI = `<div class="Course_Card">     
                <h3>${toUpperCase(Courses.title)}</h3>
                <p>Price: ${Courses.price}</p>
                <p>Rating: ${Math.round(Courses.rating * 10) / 10}</p>
                <p>Languages: ${Courses.languages}</p>
                <p>Instructor: ${toUpperCase(Courses.instructor)}</p>
                <p>Contact: ${Courses.contact}</p>
            </div>`
        course_container.innerHTML += courseUI
    })
}

const findTopRatedCourse = () => {
    const topRated = courses.reduce((topRated, crntCourse) => {
        return (crntCourse.rating > topRated.rating) ? crntCourse : topRated
    })
    return topRated
}

function TopRatedCourse(Courses) {
    const TopValue = document.querySelector(".TopRatedCourseContent").innerHTML = `<div class="Course_Card">     
                <h3>${toUpperCase(Courses.title)}</h3>
                <p>Price: ${Courses.price}</p>
                <p>Rating: ${Math.round(Courses.rating * 10) / 10}</p>
                <p>Languages: ${Courses.languages}</p>
                <p>Instructor: ${toUpperCase(Courses.instructor)}</p>
                <p>Contact: ${Courses.contact}</p>
            </div>`
    return TopValue
}

const getSearchData = (courses,value) => {
    const FilterdData = courses.filter((items)=>{
        return items.title.toLowerCase().includes(value.toLowerCase())
    })
    displayCourses(FilterdData)
}

function searchCourse(event) {
    const searchValue = document.querySelector("#search")
    searchValue.addEventListener("input",(event)=>{
        getSearchData(courses,event.target.value)
    })
}

const Search = (value) => {
    
    const getClearButton = document.querySelector("body > section.search > button.clearBtn")

    getClearButton.addEventListener("click",()=>{
        document.querySelector('#search').value = ""
        displayCourses(courses)
    })
}

TopRatedCourse(findTopRatedCourse())
displayCourses(courses)
searchCourse()
Search()