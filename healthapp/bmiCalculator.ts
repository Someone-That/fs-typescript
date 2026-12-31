export const calculateBmi = (height: number, weight: number) => {
  const bmi: number = weight/((height/100)*(height/100));

  if (bmi < 18.5) return 'Underweight range';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight range';
  return 'Obese range';
};

if (process.argv[1] === import.meta.filename) {
  const height: number = Number(process.argv[2]);
  const weight: number = Number(process.argv[3]);
  console.log(calculateBmi(height, weight));
}

