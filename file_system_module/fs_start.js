import fs from 'fs'
fs.stat("crud.js",(err,stats)=>{
    if(err){
        console.log(err);
        return
    }
    console.log(stats.size);
    console.log(stats.mtime.toISOString());
})