function solution(survey, choices) {
    const type = ["RT", "CF", "JM", "AN"]
    let arr = Array(4).fill(0); // rt, cf, jm, an
    
    for(let idx = 0; idx < survey.length; idx++){
        if(survey[idx].includes("R")){
            arr[0] += survey[idx][0] === "R" ? choices[idx] - 4 : -(choices[idx] - 4)
        }
        if(survey[idx].includes("C")){
            arr[1] += survey[idx][0] === "C" ? choices[idx] - 4 : -(choices[idx] - 4)
        }
        if(survey[idx].includes("J")){
            arr[2] += survey[idx][0] === "J" ? choices[idx] - 4 : -(choices[idx] - 4)
        }
        if(survey[idx].includes("A")){
            arr[3] += survey[idx][0] === "A" ? choices[idx] - 4 : -(choices[idx] - 4)
        }
    }
    
    
    return arr.map((e,i) => e > 0 ? type[i][1] : type[i][0]).join("");
}