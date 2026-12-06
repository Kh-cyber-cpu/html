// console.log("Hello world");

const { createServer } = require('node:http');
const hostname = '127.0.0.1';
const port = 3000;
const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  //res.end('Hello World this is khushi');
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>pseudo selector & more designing</title>
    <style>
        .container{
            border: 2px solid red;
            background-color: rgb(182, 214, 94) ;
            padding: 34px;
            margin: 34px;
            width: 666px;
        }
        a{
            text-decoration: none;
            color: black;
        }
        a:hover{
            color: black;
            background-color:rgb(201, 27, 42) ;
        }
        a:visited{
            color: yellow;
        }
        a:active{
            background-color: rgb(182, 22, 120);
        }
        
        .btn{
            background-color: blue;
            padding: 6px;
            border: none;
            cursor: pointer;
            font-size: 15px;
            border-radius: 4px;
            font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
            font-weight: bold;

        }
        .btn:hover{
            background-color: orangered;
            color: blueviolet;
        }

        
    </style>
</head>
<body>
    <div class="container" id="cont1">
        <h3>This is my heading</h3>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugiat, nostrum inventore voluptatibus iste provident ea quia 
            reprehenderit sequi accusantium cum iusto debitis in tempora culpa architecto dolorum consequatur explicabo quam?</p>
          <a href="https://google.com" class="btn"> Read more</a>
          <button class="btn">contanct us </button>
    </div>
</body>
</html>`);
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
`node`