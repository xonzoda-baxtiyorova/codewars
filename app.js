// codewars.com
// How good are you really? 8kyu

// 1. Sinfdagi o'quvchilarning umumiy baholari yig'indisini topish - a
// 2. umumiy baholari yig'indisini o'quvchilar soniga bo'lamiz - b
// 3. agar b katta bo'lsa yourPoints dan false qaytarsin, bo'lmasa true

function betterThanAverage(classPoints, yourPoints) {
  let total_points = 0;

  for(key of classPoints){
    total_points += key
  }

  let avg_point = total_points / classPoints.length
  return avg_point > yourPoints || avg_point == yourPoints ? false : true
}

console.log(betterThanAverage([10, 20, 30, 40], 5));

