import { writeFileSync } from 'node:fs';
import { LEVELS } from 'C:/Users/Tomy/tesina-quest/src/content/levels';
import { STUDY } from 'C:/Users/Tomy/tesina-quest/src/content/study';

const payload = {
  levels: LEVELS.map((level) => ({
    id: level.id,
    codename: level.codename,
    paperTitle: level.paperTitle,
    paperAuthors: level.paperAuthors,
    paperUrl: level.paperUrl,
    topic: level.topic,
    quiz: level.quiz,
    terms: level.fragments.flatMap((fragment) => fragment.terms),
  })),
  study: STUDY,
};

writeFileSync(process.argv[2], JSON.stringify(payload), 'utf-8');
console.log('content.json exported');
