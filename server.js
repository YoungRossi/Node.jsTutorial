import http from 'http'
const PORT = 8000
const server = http.createServer((req, res)=>{
    console.log(`${req.method}: ${req.url}`)
    res.write("Hello World")
    res.end()
})


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})