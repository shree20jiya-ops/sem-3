import fs from 'fs'
fs.writeFile("config.txt","ELCE-A",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("file created")
})

fs.readFile("config.txt",{encoding:"utf8"},(err,data)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Data:",data);
})

fs.appendFile("config.txt","ELCE-A",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("file updated");
})
fs.rm("config.txt", (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("file deleted");
});





















































































































































































































