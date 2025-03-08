
const fs = require('fs');


const filePath = 'information.json'
let rawData = fs.readFileSync(filePath);
let jsonData = JSON.parse(rawData);



async function api(){

    var pageCount;
    fs.writeFileSync(filePath, '[]', 'utf8');
    var curPage;
    var curTest;
    try{
        const res = await fetch("https://api.typer.io/api/user/47780/matches?matchPage=1")
        const data = await res.json();
        const pageCount = data.result.totalPages;
     
  
    
        for(let i = 1; i <= pageCount; i++){
            const pageRes = await fetch("https://api.typer.io/api/user/47780/matches?matchPage="+i)
            const pageData = await pageRes.json();
            curPage = i;
            console.log(curPage);
            
            for(let i =0; i < pageData.result.data.length; i ++){
                curTest = i;
                jsonData.push({
                    accuracy : pageData.result.data[i].accuracy, 
                    wpm : pageData.result.data[i].wpm
                })
                }  
             }  
             fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2), 'utf8');
    } catch (error){
        console.error("Error fetching data: "+ curPage + " : " + curTest , error)
    }
   
    toTxt();

}


function toTxt(){
    fs.writeFileSync("acc.txt", '', "utf8");
    fs.writeFileSync("wpm.txt", '', "utf8");
    fs.writeFileSync("num.txt", '', "utf8");
    console.log(jsonData.length)
    for(let i = jsonData.length -1; 0 <= i; i--){
        let acc = jsonData[i].accuracy
        let wpm = jsonData[i].wpm
        fs.appendFileSync("acc.txt", acc + "\n", "utf8");
        fs.appendFileSync("wpm.txt", wpm + "\n", "utf8");
        fs.appendFileSync("num.txt", jsonData.length - i + "\n", "utf8");
    }

}

toTxt();

