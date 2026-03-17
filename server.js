// Please i was really stuck here so i had to use AI on this part of the code
import express from "express"
import fs from "fs"
import path from "path"

const app = express()

app.use(express.static("dist"))

app.use((req, res) => {
    const html = fs.readFileSync(path.resolve("dist/index.html"), "utf-8")
    res.send(html)
})

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000")
})