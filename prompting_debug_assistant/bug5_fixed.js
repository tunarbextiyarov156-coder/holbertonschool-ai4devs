// Intended: Return the three highest scores, from highest to lowest.

function topThree(scores) {
    const ranked = [...scores].sort((a, b) => b - a);

    return ranked.slice(0, 3);
}

function printScores(label, scores) {
    console.log(`${label}: ${scores.join(", ")}`);
}

const gameScores = [9, 80, 100, 25, 7];

const winners = topThree(gameScores);

printScores("All scores", gameScores);
printScores("Top three scores", winners);
