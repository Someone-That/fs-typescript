const calculateBmi = (height: number, weight: number) => {
  const bmi: number = weight/((height/100)*(height/100));

  if (bmi < 18.5) return 'Underweight range';
  if (bmi < 25) return 'Normal range';
  if (bmi < 30) return 'Overweight range';
  return 'Obese range';
}

console.log(calculateBmi(180, 74));
