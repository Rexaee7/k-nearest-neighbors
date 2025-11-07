function distance(a, b) {
  return Math.sqrt(a.reduce((sum, val, i) => sum + (val - b[i]) ** 2, 0));
}

function knn(data, labels, input, k) {
  const distances = data.map((point, i) => ({
    label: labels[i],
    dist: distance(point, input)
  }));

  distances.sort((a, b) => a.dist - b.dist);

  const kNearest = distances.slice(0, k);
  const votes = {};
  kNearest.forEach(n => (votes[n.label] = (votes[n.label] || 0) + 1));

  return Object.keys(votes).reduce((a, b) =>
    votes[a] > votes[b] ? a : b
  );
}

const data = [
  [2, 4], [4, 2], [4, 4], [1, 3], [3, 1]
];
const labels = ["Sports", "TV", "Sports", "TV", "Sports"];

console.log("KNN Prediction →", knn(data, labels, [3, 3], 3)); // → "Sports"