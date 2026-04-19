const ws = new WebSocket('ws://localhost:5500')


ws.onmessage = async (event)=>{
    if (event.data instanceof Blob){
        const text = await event.data.text();
        document.getElementById('information').innerHTML = text
    }

}


ws.onopen = ()=>{
    document.getElementById('btn').addEventListener('click',()=>{   
    const count = Math.random()
    ws.send(count)
})

}


