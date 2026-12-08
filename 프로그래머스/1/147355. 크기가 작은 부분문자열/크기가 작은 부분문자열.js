function solution(t, p) {
    let answer = 0;
    let pl = p.length;
    let ts = 0;

    for(let i = 0; i <t.length; i++) {
        ts = t.slice(i, i + pl)
        if ((ts.length === p.length) && (ts <= p))  {
            answer += 1;
        }
    }
    return answer;
}