import EventEmitter from"node:events";
const emitter = new EventEmitter()
//event registration
emitter.on("orderPlaced",(orderName)=>{//()ye call back function hai
console.log(`Order $(orderName) Placed Successfully`)
})
emitter.emit("orderPlaced")