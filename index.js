const jsonserver =require ('json-server')

const server =jsonserver.create()

const middlewares=jsonserver.defaults()

const route= jsonserver.router('db.json')

server.use(middlewares)
server.use(route)

const port=3000||process.env.port

server.listen(port,()=>{
    console.log(`server is listening ${port}`)
})