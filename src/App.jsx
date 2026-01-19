
import './App.css'
import avatarImage from "./assets/girl.jpg"
import ProfilePage from "./components/ProfilePage"
function App() {
  const user = {
    name: "Zahra Ahmadi",
    username: "@Zahra",
    avatarImage: avatarImage,
    xp: 40,
    lastActive: "Dec 31 2025",
    streakDays: 5,
    longestStreak: 3,
    recentBadgeText: "No badges earned yet",

    personalInfo : {
      Email: "zahraahmadi7303@gmail.com",
      Gender: "Femail",
      Country: "Afghanistan",
      "Province or State": "Kabul",
      "Teaching Experience": "3",
      "Date of Birth": "3/3/1999",
      "Online Portfolio Link" : "N/A",
      "Linkdin Link": "Open the link", 
      Languages: "Farsi, English",
      Bio: "Student in CTI"
    },
    accountDetails: {
      Role: "Student",
      Status: "Active",
      Verification: "Verified"
    }
  }
  return (
    <div className = 'page'>
        <ProfilePage user = {user}></ProfilePage>
    </div>
  )
}

export default App
