import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
const app = express();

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

  res.json({
    weight,
    height,
    bmi: calculateBmi(height, weight),
  });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
