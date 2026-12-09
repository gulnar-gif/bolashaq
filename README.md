# BOLASHAQ

Our UI/UX project helps high school students explore possible careers. We used Figma for the design and React for the coded version.

## Team

- Gulnar: 01–06 screens and shared project code.
- Zhaniya: 07–12 screens.

The Final Design frames are in the Figma file: https://www.figma.com/design/oJwux9qkzubx7awq0oGlIk/BOLASHAQ?node-id=24-2

## Run the app

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```

Use npm install (not npm ci) until the package lock has been refreshed for the new router and icon dependencies.

## How the app works

The Welcome button opens interest selection. Select at least one interest, then take the eight-question quiz. Each answer adds one point to its career. The app counts the answers again when a student changes an answer, so no point is counted twice. It shows the three careers with the highest scores. The Explore page has filters, a real search field and bookmarks. Each career profile uses the same detail component with different data. Bookmarks are saved in localStorage.

## Files

- src/pages: the first six real screens.
- src/components: shared Button, ScreenLayout, Header, BackButton, CareerIcon, BookmarkButton, CareerCard, InterestCard, ProgressBar, CategoryChip and BottomNavigation.
- src/data/careers.js: six career profiles, categories and comparison information.
- src/data/quiz.js: eight questions, scores and ranking.
- src/data/activities.js: shared job task, feedback and roadmap data from Figma.
- src/context/CareerProvider.jsx and useCareer.js: app state.
- src/index.css: Figma color, spacing and typography variables.
- public/bolashaq: original exported Figma SVG artwork and icons.

## Zhaniya's part

The six routes /compare, /try-job, /feedback, /roadmap, /saved and /empty currently use TeamScreen, a temporary placeholder. Create your own six page files and replace the six placeholder routes in App.jsx. Do not change Gulnar's pages.

Import shared state:
```jsx
import { useCareer } from '../context/useCareer.js'
import { getCareer } from '../data/careers.js'
import { roadmaps, jobTasks } from '../data/activities.js'
```

- Compare: use compareAId, compareBId, compareOrigin, changeComparedCareer(). Read profiles using getCareer(id). To open a profile, call selectCareer(id, 'compare') and navigate to /career/id with state: { from: 'compare' }.
- Try a Job: use selectedCareer, jobTask, jobAnswer (0 means no answer, 1 and 2 mean the choices), setJobAnswer. For submission go to /feedback only after an answer.
- Feedback: use feedbackCorrect, feedbackTitle, jobTask.reason and jobTask.feedbackPoints. Retry by setJobAnswer(0) and go to /try-job. For roadmap call startRoadmap(selectedCareerId, 'feedback').
- Roadmap: use roadmaps[selectedCareerId], roadmapFrom, saveCareer(id). To return, choose /feedback or /career/id using roadmapFrom.
- Saved: use savedCareers (an array of numeric career IDs), removeCareer(id), savedCount, and selectCareer(id, 'saved'). If the last career is removed, go to /empty.
- Empty: Explore button goes to /explore. BottomNavigation can be reused with active="saved".

Use ScreenLayout and shared CSS variables. No need to install a second project or write another Context.

The quiz is a simple exploration tool, not a professional assessment. The mobile mock status bar is decorative. Full browser and user testing should be done after both halves are merged.
