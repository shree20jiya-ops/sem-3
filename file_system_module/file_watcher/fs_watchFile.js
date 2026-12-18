const fs=require ('fs')
fs.watchFile("info.txt",(curr,prev)=>{//fs watch function use krta hai operating system me ke file  system module ka
    console.log("curr:",curr);
    console.log("prev:",prev);
})