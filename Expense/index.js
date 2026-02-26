const http=require('http');
const fs=require('fs');
const path=require('path');
let expenses=[];
function requestListener(req,res){
  let url=req.url;
  let method=req.method;
  if(url==='/style.css'){
    res.setHeader('Content-Type','text/css');
    fs.readFile(path.join(__dirname,'style.css'),(err,data)=>{
      res.write(data);
      res.end();
    })
  }
  else if(url==='/' || url==='/home'){
    res.setHeader('Content-Type','text/html');
    res.write(`
<html lang="en">
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="firstPage">
    <form action="/expenses" method="POST" onsubmit="return validateForm()">
      <input type="text" placeholder="Enter item" name="item" class='itemInput' id="item">
      <input type="number" placeholder="Amount" name="amount" class='amount'>
      <div class="calculateBtn">
        <button type="submit">Calculate</button>
      </div>
    </form> 
  </div>

  <script>
    function validateForm(){
      let item=document.getElementById('item').value.trim();
      if(item===""){
        alert("please enter item name");
        return false; 
      }
      return true;
    }
  </script>

</body>
</html>
`)
      res.end();
  }
  else if(url==='/expenses' && method==="POST"){
    let body='';
    req.on('data',function(chunk){
      body+=chunk.toString();
    })
    let total=0;
    req.on('end',function(){
      const params=new URLSearchParams(body);
      let amount=Number(params.get('amount'));
      let item=params.get('item');
      expenses.push({item,amount});
      let list = '';
      for (let i=0;i<expenses.length;i++) {
        list+=`
        <div class='listsItems'>
        <h3>${expenses[i].item}</h3>
        <p>${expenses[i].amount}</p>
        </div>
        `;
      }
      total=0;
      for (let i=0;i<expenses.length;i++) {
        total+=expenses[i].amount;
      }

      res.setHeader('Content-Type','text/html');
      res.write(`
<html lang="en">
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="secondPage">
    <h2>All the Expenses</h2>
    ${list}
    <h2>Total:${total} rupees</h2>
    <a href="/">go back</a>
  </div>
</body>
</html>
        `)
      res.end();
    })
  }
  else{
    res.write('server error');
    res.end();
  }
}
const pots=3003;
const server=http.createServer(requestListener);
function requestListen(){
  console.log(`your server is running at the address http://localhost:${pots}`);
}
server.listen(pots,requestListen);

