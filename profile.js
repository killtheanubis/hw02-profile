// ეს პროგრამა ქმნის მომხმარებლის პროფილის ბარათს და ანახლებს მონაცემებს
const userName = "David";
const city = "Tbilisi";
let age = 33;
let completedCourses = 1;
let isStudent = true;
completedCourses += 1; 
// ვბეჭდავთ განახლებულ ბარათს
console.log(`
--- მომხმარებლის ბარათი ---
სახელი: ${userName}
ქალაქი: ${city}
ასაკი: ${age}
სტუდენტი: ${isStudent}
გავლილი ლექციები: ${completedCourses}
`);