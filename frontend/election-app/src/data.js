import Candidate1 from "./assets/Candidate1.jpg"
import Candidate2 from "./assets/Candidate2.jpg"
import Candidate3 from "./assets/Candidate3.jpg"
import Thumbnail1 from "./assets/Thumbnail1.jpg"
import Thumbnail2 from "./assets/Thumbnail2.webp"
import Thumbnail3 from "./assets/Thumbnail3.webp"

export const elections = [

    {
        id: 'e1',
        title: 'Harvard Presidential Elections 2024',
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqu",
        thumbnail: Thumbnail1,
        candidates: ["c1", "c2", "c3", "c4"],
        voters: []
    },

    {
        id: 'e2',
        title: 'legon SRC Presidential Elections 2024',
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqu",
        thumbnail: Thumbnail2,
        candidates: ["c1", "c2", "c3", "c4"],
        voters: []
    },

    {
        id: 'e3',
        title: 'Stanford Presidential Elections 2024',
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqu",
        thumbnail: Thumbnail3,
        candidates: ["c1", "c2", "c3", "c4"],
        voters: []
    }]

export const candidates = [
    {
        id: 'c1',
        fullName: 'Enoch Ganyo',
        image: Candidate1,
        motto: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        voteCount: 23,
        election: 'e1'
    },
    {
        id: 'c2',
        fullName: 'Anoch Ganyo',
        image: Candidate2,
        motto: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        voteCount: 18,
        election: 'e1'
    },
       {
        id: 'c3',
        fullName: 'Dora Ganyo',
        image: Candidate3,
        motto:"Lorem ipsum dolor sit amet, consectetur adipiscing elit",
        voteCount: 3,
        election:'e2'
    }
]

export const voters = [
    {
        id:'v1',
        fullName:"Ernest Achiever",
        email:"achiever@gmail.com",
        password:"achiever123",
        isAdmin: true,
        votedElections:["e2"]
    },
    {
        id:'v2',
        fullName:"Doris enndj",
        email:"doris@l.com",
        password:"doris1233",
        isAdmin: false,
        votedElections:["e1","e2"]
    },
    {
        id:'v3',
        fullName:"Ernest Dora",
        email:"Ernest@hmail.com",
        password:"Ernestr123",
        isAdmin: false,
        votedElections:["e1","e2"]
    },
    {
        id:'v4',
        fullName:"Diana Ayi",
        email:"diana@gmail.com",
        password:"dianar123",
        isAdmin: true,
        votedElections:[]
    },
]