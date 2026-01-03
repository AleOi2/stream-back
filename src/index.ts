
import express from "express"
import { Readable, Transform, Writable, pipeline } from "node:stream"
import { Request, Response } from 'express';
import cors from 'cors';

const router = express.Router();
const app = express();
const port = 3000;




const writable = new Writable({
    write(chunk, encoding, callback) {
        console.log(chunk.toString())
    }
})

// Home page route
router.get("/", async function (req: Request, res: Response) {
    const asyncReadable = async function*(){
        for (let index = 0; index < 1e5; index++) {
            const person = {
                id: Date.now() + index, name: `Teste - ${index}`
            }
            yield JSON.stringify(person);
        }
    }
    

    // const readable = new Readable({
    //     read() {
    //         for (let index = 0; index < 1e5; index++) {
    //             const person = {
    //                 id: Date.now() + index, name: `Teste - ${index}`
    //             }
    //             this.push(JSON.stringify(person));

    //         }
    //         this.push(null)
    //     }
    // });



    let index = 0;
    const transform = new Transform({
        transform(chunk, encoding, callback) {
            let data = JSON.parse(chunk);
            let result;
            result = `{"id":${data.id},"name":"${data.name.toUpperCase()}" },\n`;
            // if (index == 0) {
            //     result = `${result}\n`;
            //     // result = `[${result}\n`;
            // }
            // if (index == 1e5 - 1) {
            //     result = `{ "id":${data.id},"name":"${data.name.toUpperCase()}" }`;
            // }
            console.log("Verificando o valor de data")
            console.log(result)
            index = index + 1;
            callback(null, result);

        },

        flush(callback) {
            console.log('Flush')
            callback(null, ']')
        }
    })

    try {
        pipeline(
            asyncReadable(),
            transform,
            res,
            (error) => {
                if (error) {
                    console.error('Pipeline failed', error);
                } else {
                    console.log('Pipeline succeeded');
                }
            }
        );

    } catch (error) {
        console.log('error')
        console.log(error)
    }

    // createReadStream(path.join(__dirname, 'files/big.file'))
    // .pipe(res)

});

// About page route
router.get("/about", function (req, res) {
    res.send("About this wiki");
});


app.use(cors());
app.use("/", router);

app.listen(port, function () {
    console.log(`Example app listening on port ${port}!`);
});