import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const heightParam = req.query.height;
  const weightParam = req.query.weight;

  if (
    typeof heightParam !== 'string' ||
    typeof weightParam !== 'string' ||
    heightParam.trim() === '' ||
    weightParam.trim() === ''
  ) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }

  const height = Number(heightParam);
  const weight = Number(weightParam);

  if (!Number.isFinite(height) || !Number.isFinite(weight)) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
  }

  res.json({
    weight,
    height,
    bmi: calculateBmi(height, weight),
  });
});

app.post('/exercises', (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { daily_exercises, target } = req.body;

  if (!daily_exercises || target === undefined) {
    return res.status(400).send({ error: 'parameters missing' });
  }

  const numericTarget = Number(target);

  if (!Array.isArray(daily_exercises) || !Number.isFinite(numericTarget)) {
    return res.status(400).send({ error: 'malformatted parameters' });
  }

  const exerciseHours: number[] = [];
  for (const h of daily_exercises) {
    const hours = Number(h);
    if (!Number.isFinite(hours)) {
      return res.status(400).send({ error: 'malformatted parameters' });
    }
    exerciseHours.push(hours);
  }

  const result = calculateExercises(exerciseHours, numericTarget);
  return res.send(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
