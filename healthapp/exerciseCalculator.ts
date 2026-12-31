interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (exerciseHours: number[], target: number): Result => {
  const periodLength = exerciseHours.length;
  const trainingDays = exerciseHours.filter((hours) => hours > 0).length;
  const totalExerciseHours = exerciseHours.reduce((total, hours) => total + hours, 0);
  const average = periodLength === 0 ? 0 : totalExerciseHours / periodLength;
  const success = average >= target;

  const percentOfTarget = target === 0 ? 0 : (average/target) * 100;

  let rating: number = 0;
  if (percentOfTarget <= 50) {
    rating = 1;
  } else if (percentOfTarget <= 100) {
    rating = 2;
  } else {
    rating = 3;
  }

  let ratingDescription: string;
  if (rating === 1) {
    ratingDescription = 'chud';
  } else if (rating === 2) {
    ratingDescription = 'mid';
  } else {
    ratingDescription = 'good boy';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

const target = Number(process.argv[2]);
const exerciseHours = process.argv.slice(3).map(Number);

console.log(calculateExercises(exerciseHours, target));

