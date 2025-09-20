require('dotenv').config()

const express = require('express')

const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/ex', (req, res) => {
    res.send('twitter')
})

app.get('/infidel', (req, res) => {
    res.send('<h1>I was an atheist ,until i realised I am God</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

