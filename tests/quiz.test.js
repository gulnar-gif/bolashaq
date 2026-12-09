import { test } from 'node:test'
import assert from 'node:assert/strict'
import { questions, getRecommendations, getScores } from '../src/data/quiz.js'
import { careers, getCareer } from '../src/data/careers.js'
import { roadmaps, jobTasks } from '../src/data/activities.js'

test('8 questions with 6 career options each', () => {
  assert.equal(questions.length, 8)
  for (const question of questions) {
    assert.equal(question.options.length, 6)
    assert.deepEqual(question.options.map(option => option.careerId), [1,2,3,4,5,6])
  }
})
test('all 6 career profiles and shared tasks exist', () => {
  for (const {id} of careers) {
    assert.ok(getCareer(id))
    assert.equal(roadmaps[id].length, 4)
    assert.equal(jobTasks[id].choices.length, 2)
    assert.ok([1, 2].includes(jobTasks[id].correctAnswer))
  }
})
test('recommendations are ranked by score, ties by original order', () => {
  assert.deepEqual(getRecommendations([2,2,2,3,3,4,5,6]).map(c => c.id), [2,3,4])
  assert.deepEqual(getRecommendations([1,1,2,2,3,3,4,4]).map(c => c.id), [1,2,3])
})
test('changing an answer replaces its point instead of adding a second point', () => {
  const answers = [1,1,1,2,2,3,4,5]
  assert.equal(getScores(answers)[1], 3)
  answers[0] = 6
  const scores = getScores(answers)
  assert.equal(scores[1], 2)
  assert.equal(scores[6], 1)
  assert.equal(Object.values(scores).reduce((sum, n) => sum + n, 0), 8)
})
