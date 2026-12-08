alert("Welcome to Digital Learning Platform!");
function loginUser(event) {
    event.preventDefault();

    const role = new URLSearchParams(
        window.location.search
    ).get("role");

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    if (username.trim() === "" ||
        password.trim() === "") {
        alert("Please enter username and password");
        return;
    }

    if (role === "student") {
        window.location.href = "student-dashboard.html";
    }
    else if (role === "teacher") {
        window.location.href = "teacher-dashboard.html";
    }
    else {
        alert("Invalid login role");
    }
}
function changeLanguage(language) {

    const translations = {
        en: {
            title: "Digital Learning",
            home: "Home",
            subjects: "Our Subjects",
            materials: "Study Materials",
            videos: "Educational Videos",
            about: "About Our Project",
            welcome: "Welcome to Digital Learning Platform",
            quality: "Quality Education for Every Student",
            learn: "Learn Anytime, Anywhere!",
            start: "Start Learning"
        },

        kn: {
            title: "ಡಿಜಿಟಲ್ ಕಲಿಕೆ",
            home: "ಮುಖಪುಟ",
            subjects: "ನಮ್ಮ ವಿಷಯಗಳು",
            materials: "ಅಧ್ಯಯನ ಸಾಮಗ್ರಿಗಳು",
            videos: "ಶೈಕ್ಷಣಿಕ ವೀಡಿಯೊಗಳು",
            about: "ನಮ್ಮ ಯೋಜನೆಯ ಬಗ್ಗೆ",
            welcome: "ಡಿಜಿಟಲ್ ಕಲಿಕಾ ವೇದಿಕೆಗೆ ಸ್ವಾಗತ",
            quality: "ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೂ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ",
            learn: "ಯಾವಾಗ ಬೇಕಾದರೂ, ಎಲ್ಲಿಯಾದರೂ ಕಲಿಯಿರಿ!",
            start: "ಕಲಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ"
        }
    };

    const selected = translations[language];

    document.getElementById("siteTitle").innerText = selected.title;
    document.getElementById("homeLink").innerText = selected.home;
    document.getElementById("subjectLink").innerText = selected.subjects;
    document.getElementById("materialLink").innerText = selected.materials;
    document.getElementById("videoLink").innerText = selected.videos;
    document.getElementById("aboutLink").innerText = selected.about;

    document.getElementById("welcome").innerText = selected.welcome;
    document.getElementById("quality").innerText = selected.quality;
    document.getElementById("learn").innerText = selected.learn;
    document.getElementById("start").innerText = selected.start;
}