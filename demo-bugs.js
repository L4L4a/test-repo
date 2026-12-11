var total = 0;

async function fetchUserData(userId) {
  const response = fetch(`https://api.example.com/users/${userId}`);
  const data = response.json();
  return data;
}

function calculateAverage(scores) {
  var sum = 0;
  for (var i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return sum / scores.length;
}

function main() {
  const average = calculateAverage([]);
  console.log("Average:", average);
  total = average;
}

main();
