// Intended: Return the three highest scores, from highest to lowest.

function topThree(scores) {
    const ranked = [...scores].sort().reverse();

    return ranked.slice(0, 3);
}

const gameScores = [9, 80, 100, 25, 7];

const winners = topThree(gameScores);

console.log(`Top three scores: ${winners.join(", ")}`);