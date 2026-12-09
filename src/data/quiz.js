import { careers } from './careers.js'

// Every answer in a question gives one point to its matching career.
export const questions = [
  ['Which activity do you enjoy most?', 'Creating visual designs', 'Building apps or solving tech problems', 'Explaining ideas to others', 'Caring for people', 'Promoting an idea or product', 'Designing buildings and spaces'],
  ['Which school subject interests you most?', 'Art and design', 'Computer science', 'Languages and literature', 'Biology and chemistry', 'Business and economics', 'Geometry and technical drawing'],
  ['What type of project would you enjoy?', 'Designing a mobile app', 'Building a website', 'Creating a lesson plan', 'Helping patients', 'Launching a new brand', 'Designing a modern house'],
  ['Which skill would you like to develop?', 'Visual creativity', 'Programming', 'Communication and teaching', 'Medical knowledge', 'Leadership and marketing', 'Spatial thinking'],
  ['What kind of problems do you enjoy solving?', 'Making products easier to use', 'Solving technical problems', 'Helping others understand', "Improving people's health", 'Attracting customers', 'Planning functional spaces'],
  ['Which work environment do you prefer?', 'Creative design studio', 'Technology company', 'School or learning center', 'Hospital or clinic', 'Business office', 'Architecture studio'],
  ['What motivates you the most?', 'Creating beautiful experiences', 'Building innovative technology', 'Helping others learn', "Improving people's well-being", 'Growing a successful business', 'Creating inspiring spaces'],
  ['Which future career sounds most exciting?', 'UI/UX Designer', 'Software Developer', 'Teacher', 'Doctor', 'Marketing Specialist', 'Architect'],
].map(([text, ...answers]) => ({
  text,
  options: answers.map((label, index) => ({ careerId: index + 1, label })),
}))

export function getScores(answers) {
  const scores = Object.fromEntries(careers.map(career => [career.id, 0]))
  answers.forEach(id => { if (Object.hasOwn(scores, id)) scores[id] += 1 })
  return scores
}

export function getRecommendations(answers) {
  const scores = getScores(answers)
  return [...careers].sort((a, b) => scores[b.id] - scores[a.id] || a.id - b.id).slice(0, 3)
}
