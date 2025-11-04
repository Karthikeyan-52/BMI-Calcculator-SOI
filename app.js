function calculateBMI(weight, height) {
    return weight / (height * height);
}

function getHealthCategory(bmi) {
    if (bmi < 18.5) {
        return 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        return 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        return 'Overweight';
    } else {
        return 'Obese';
    }
}

document.getElementById('calculate-btn').addEventListener('click', function() {
    const weight = parseFloat(document.getElementById('weight').value);
    const heightCm = parseFloat(document.getElementById('height').value);
    const heightM = heightCm / 100; // Convert cm to meters

    if (!isNaN(weight) && !isNaN(heightCm) && heightCm > 0) {
        const bmi = calculateBMI(weight, heightM);
        const category = getHealthCategory(bmi);
        document.getElementById('result').innerText = `Your BMI is ${bmi.toFixed(2)} (${category})`;
    } else {
        document.getElementById('result').innerText = 'Please enter valid weight and height.';
    }
});