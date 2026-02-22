** start of script.js **

function countMedals(winners) {
   let stats={}


    for(let i=0;i<winners.length ;i++){
        
           for(let j=0;j<winners[i].length ;j++){

                if(!stats[winners[i][j]]){
                    stats[winners[i][j]]={Gold:0,Silver:0,Bronze:0,total:0}
                }

                if(j==0)stats[winners[i][j]].Gold++
                if(j==1)stats[winners[i][j]].Silver++
                if(j==2)stats[winners[i][j]].Bronze++

                stats[winners[i][j]].total++

           }
      
    }
            let arr= Object.entries(stats)

             arr.sort((a, b) => {
                // 1. هل الذهب متساوي؟
                if (b[1].Gold !== a[1].Gold) {
                      return b[1].Gold - a[1].Gold;
                    }
                    return a[0].localeCompare(b[0]);
             });


  let output = "Country,Gold,Silver,Bronze,Total\n";
  for (let i = 0; i < arr.length; i++) {
    const [country, medals] = arr[i];
    output += `${country},${medals.Gold},${medals.Silver},${medals.Bronze},${medals.total}\n`;
  }
  return output.trim();
 }

** end of script.js **

