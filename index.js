var homeButton = document.getElementById('home');
var workButton = document.getElementById('work');
var skillsButton = document.getElementById('skills');
var educationButton = document.getElementById('education');

var homeContent = document.querySelector('.home-content');
var workContent = document.querySelector('.work-history-content');
var skillsContent = document.querySelector('.skills-content');
var educationContent = document.querySelector('.education-content');

homeButton.addEventListener('click', function() {
    homeContent.style.display = 'block';
    workContent.style.display = 'none';
    skillsContent.style.display = 'none';
    educationContent.style.display = 'none';
});

workButton.addEventListener('click', function() {
    homeContent.style.display = 'none';
    workContent.style.display = 'block';
    skillsContent.style.display = 'none';
    educationContent.style.display = 'none';
});

skillsButton.addEventListener('click', function() {
    homeContent.style.display = 'none';
    workContent.style.display = 'none';
    skillsContent.style.display = 'block';
    educationContent.style.display = 'none';
});

educationButton.addEventListener('click', function() {
    homeContent.style.display = 'none';
    workContent.style.display = 'none';
    skillsContent.style.display = 'none';
    educationContent.style.display = 'block';
});

