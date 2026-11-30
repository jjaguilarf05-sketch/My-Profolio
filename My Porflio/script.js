// A1: Check that the external JavaScript file is connected.
console.log('JavaScript is connected!');

// A2: Store a string, a number, and an array, then log their values.
const studentName = 'Jose Aguilar';
let studyYear = 3;
const skills = ['Java', 'Artificial intelligence', 'Computer hardware'];

console.log('Student name:', studentName);
console.log('Study year:', studyYear);
console.log('Skills:', skills);

// A3: This function takes one parameter and returns a message.
function makeWelcomeMessage(name) {
  return `Welcome, ${name}!`;
}

console.log(makeWelcomeMessage(studentName));
console.log(makeWelcomeMessage('visitor'));

// A4: Select three page elements and check that each was found.
const portfolioHeader = document.querySelector('#portfolio-header');
const themeButton = document.querySelector('#theme-button');
const timeGreeting = document.querySelector('#time-greeting');

console.log('Header element:', portfolioHeader);
console.log('Theme button element:', themeButton);
console.log('Greeting element:', timeGreeting);

// A5: Log every click on the existing portfolio header.
if (portfolioHeader) {
  portfolioHeader.addEventListener('click', () => {
    console.log('The portfolio header was clicked.');
  });
}

// B1: Use the visitor's local hour to choose one of four greetings.
function getGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    return `Good morning! I'm ${studentName}.`;
  } else if (hour >= 12 && hour < 17) {
    return `Good afternoon! I'm ${studentName}.`;
  } else if (hour >= 17 && hour < 22) {
    return `Good evening! I'm ${studentName}.`;
  } else {
    return `A late-night hello from ${studentName}.`;
  }
}

if (timeGreeting) {
  const currentHour = new Date().getHours();
  timeGreeting.textContent = getGreeting(currentHour);
}

// B2: Keep the theme button's label and pressed state in sync.
function updateThemeButton() {
  if (themeButton) {
    const isDark = document.body.classList.contains('dark');
    themeButton.textContent = isDark ? 'Light mode' : 'Dark mode';
    themeButton.setAttribute('aria-pressed', String(isDark));
  }
}

// C5: Restore the saved theme. The page still works if storage is blocked.
try {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  } else if (savedTheme === 'light') {
    document.body.classList.remove('dark');
  }
} catch (error) {
  // Keep the page's default theme when localStorage is unavailable.
}

updateThemeButton();

if (themeButton) {
  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    updateThemeButton();

    // C5: Save only the theme preference, never contact form entries.
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (error) {
      // Switching themes still works without saving the preference.
    }
  });
}

// B3: Add a click handler to each native interest-card button.
const interestCards = document.querySelectorAll('.interest-card');

interestCards.forEach((card) => {
  const cardDetail = card.querySelector('.card-detail');
  if (cardDetail) {
    cardDetail.textContent = card.dataset.detail || '';
  }

  card.addEventListener('click', () => {
    // C4: Close every other card before toggling the clicked card.
    interestCards.forEach((otherCard) => {
      if (otherCard !== card) {
        otherCard.classList.remove('open');
        otherCard.setAttribute('aria-expanded', 'false');
      }
    });

    const isOpen = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(isOpen));
  });
});

// B4: Let visitors add and remove suggested skills on the home page.
const skillInput = document.querySelector('#skill-input');
const addSkillButton = document.querySelector('#add-skill');
const suggestedSkills = document.querySelector('#suggested-skills');
const skillFeedback = document.querySelector('#skill-feedback');

function addSkill() {
  if (!skillInput || !suggestedSkills || !skillFeedback) {
    return;
  }

  const newSkill = skillInput.value.trim();
  if (newSkill === '') {
    skillFeedback.textContent = 'Enter a skill before adding it.';
    skillInput.focus();
    return;
  }

  // C3: Compare the existing skills without treating capitals differently.
  let alreadyExists = false;
  suggestedSkills.querySelectorAll('li').forEach((item) => {
    const existingSkill = item.dataset.skill || '';
    if (existingSkill.toLowerCase() === newSkill.toLowerCase()) {
      alreadyExists = true;
    }
  });

  if (alreadyExists) {
    skillFeedback.textContent = 'That skill is already on the list.';
    skillInput.focus();
    return;
  }

  const skillItem = document.createElement('li');
  skillItem.dataset.skill = newSkill;

  const skillLabel = document.createElement('span');
  skillLabel.textContent = newSkill;

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.classList.add('remove-skill');
  removeButton.textContent = 'Remove';
  removeButton.setAttribute('aria-label', `Remove ${newSkill}`);

  removeButton.addEventListener('click', () => {
    skillItem.remove();
    skillFeedback.textContent = `Removed ${newSkill}.`;
    skillInput.focus();
  });

  skillItem.appendChild(skillLabel);
  skillItem.appendChild(removeButton);
  suggestedSkills.appendChild(skillItem);

  skillFeedback.textContent = `Added ${newSkill}.`;
  skillInput.value = '';
  skillInput.focus();
}

if (skillInput && addSkillButton && suggestedSkills && skillFeedback) {
  addSkillButton.addEventListener('click', addSkill);
  skillInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addSkill();
    }
  });
}

// B5: Count message characters and warn near the 500-character limit.
const messageInput = document.querySelector('#message');
const messageCounter = document.querySelector('#message-counter');

function updateMessageCounter() {
  if (!messageInput || !messageCounter) {
    return;
  }

  const characterCount = messageInput.value.length;
  const characterLimit = messageInput.maxLength;
  messageCounter.textContent = `${characterCount} / ${characterLimit} characters`;

  if (characterCount >= 450) {
    messageCounter.classList.add('near-limit');
  } else {
    messageCounter.classList.remove('near-limit');
  }
}

if (messageInput && messageCounter) {
  messageInput.addEventListener('input', updateMessageCounter);
  updateMessageCounter();
}

// B6: Show a personalized demo result without sending or saving a message.
const contactForm = document.querySelector('#contact-form');
const fullNameInput = document.querySelector('#full-name');
const contactReason = document.querySelector('#contact-reason');
const formStatus = document.querySelector('#form-status');

if (contactForm && fullNameInput && contactReason && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    // Native HTML validation happens before this submit event.
    event.preventDefault();

    const visitorName = fullNameInput.value.trim();
    const reasonLabel = contactReason.options[contactReason.selectedIndex].text;
    formStatus.textContent = `Thank you, ${visitorName}! Your selected reason is ${reasonLabel}. Demo only: no message was sent or saved.`;

    contactForm.reset();
    // reset() does not fire an input event, so update the counter explicitly.
    updateMessageCounter();
  });

  contactForm.addEventListener('input', () => {
    formStatus.textContent = '';
  });

  // Keep the HTML button disabled until the safe demo handler is attached.
  const submitButton = contactForm.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = false;
  }
}

// C2: Keep the count outside the listener so each click adds to it.
const likeButton = document.querySelector('#like-button');
let likes = 0;

if (likeButton) {
  likeButton.textContent = `Likes: ${likes}`;
  likeButton.addEventListener('click', () => {
    likes += 1;
    likeButton.textContent = `Likes: ${likes}`;
  });
}
