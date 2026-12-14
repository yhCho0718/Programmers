function solution(s) {
    let answer = '';
    let words = s.split(" ")
    
    for (let i = 0; i < words.length; i++) {
        for (let j = 0; j < words[i].length; j++) {
            j % 2 === 0 
                ?
                answer += words[i][j].toUpperCase()
                :
                answer += words[i][j].toLowerCase()
        }
        if (i < (words.length - 1)) {
            answer += ' '
        }
    }
    return answer;
}