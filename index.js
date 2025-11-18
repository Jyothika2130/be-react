//common js mpodule sysstem
const jsonServer=require('json-server')
const server=jsonServer.create() // to buit lt mini server
const middleWares=jsonServer.defaults //midleware return by json server

const route=jsonServer.router("db.json")  //data path
server.use(middleWares)    // create akiya servernod json provided middlewares

server.use(route)
 const PORT=process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log('server is running at',PORT)
})