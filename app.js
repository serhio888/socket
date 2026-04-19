import { WebSocketServer } from "ws";

const wss = new WebSocketServer({port:5500})
console.log('client aaaaa')
let clients = []


wss.on('connection',(ws)=>{
    clients.push(ws)
    console.log('client connection')
    ws.on('message', (message) => {
        console.log('получено: %s', message);
    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        console.log("suka")
        client.send(message);
      }
    });
  });
    ws.on('close',()=>{
        clients = clients.filter((client)=>client !==ws)
    })
})