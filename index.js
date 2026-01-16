const express = require("express");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// =============================== 
// PRODUTOS
// =============================== 
const produtos = [
  { id:1, nome:"TENNS CP3", preco:80.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/z0BgEbxL#yTNyhHe3ktNjnUno7MY9Ow" },
  { id:2, nome:"ABBI MISC", preco:40.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/3UMnkBJT#HeBpPI5EkJopd6Dx2n534w" },
  { id:3, nome:"ANXIOUS PANDA", preco:90.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/vJlziYQT#0zK69wKpJqkH2ffHa9DyAw" },
  { id:4, nome:"AMELIA BLONDE GIRL", preco:70.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/CwYXXBLa#UqgcMjc5ButpZVevjwj6JA" },
  { id:5, nome:"DESIRE GARCIA", preco:50.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/PpIUhLDR#Nzrhxvq1FcJb6J4kFdaoUw" },
  { id:6, nome:"LIZZY", preco:60.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/SpRDgRDL#HcDqXFBGGcVYjc1oszJTNQ" },
  { id:7, nome:"ANITTA", preco:60.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/Hs51TAJI#uwH70uBCPrgfHAj4_ByFkQ" },
  { id:8, nome:"BANANA GIRL", preco:50.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/z9omjL6S#dP8jhvUONw58DossWYlQ7Q" },
  { id:9, nome:"BABY ASHELEE LEAKS", preco:80.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/b0xHwIoA#cZpk9whNmyaaLrufjjkh4w" },
  { id:10, nome:"OMEGLE", preco:70.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/70hWzIDS#bTdzQ93htva-mTXqfKWccA" },
  { id:11, nome:"SNAPGOD ORGANIZED", preco:100.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/wIti0ThI#se2dxzMVDm0NfKaP2XXBMA" },
  { id:12, nome:"CSL", preco:50.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/yxgSEBQY#Km1OkgfcZ-oYoq7uA8eybQ" },
  { id:13, nome:"TENNS", preco:60.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/TgABiJ6a#fp_TzLyXN0Vd1-QXXHTGPw" },
  { id:14, nome:"ORIGINAL", preco:70.00, paypal:"carialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/rpZRzYAA#CZ3V-5AYeBWrdbw_31T4Tw" },
  { id:15, nome:"IZZY ARSUA", preco:70.00, paypal:"arialavagnerrodrigues@gmail.com", mega:"https://mega.nz/folder/XtoDmLTS#wV2dPqeRtn3Gs8hciFgNRw" }
];

// ===== PAYPAL =====
const PAYPAL_EMAIL = "carialavagnerrodrigues@gmail.com";
const SITE_URL = `http://localhost:${PORT}`;

// ===== ARQUIVO DE PAGAMENTOS =====
const DB_FILE = "pagamentos.json";
if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, "[]");

// =============================== 
// HOME
// =============================== 
app.get("/", (req, res) => {
  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🔥 Premium Digital Products</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #0a0a0a;
      color: #fff;
      min-height: 100vh;
      padding: 20px;
    }
    
    .bg-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(255, 142, 83, 0.1));
      z-index: -1;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }
    
    header {
      text-align: center;
      padding: 60px 20px;
      background: rgba(20, 20, 20, 0.9);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      margin-bottom: 40px;
      border: 2px solid rgba(255, 107, 107, 0.3);
      box-shadow: 0 0 50px rgba(255, 107, 107, 0.2);
    }
    
    h1 {
      font-size: 3em;
      background: linear-gradient(45deg, #ff6b6b, #ff8e53, #feca57);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 15px;
      animation: glow 2s ease-in-out infinite alternate;
    }
    
    @keyframes glow {
      from { filter: drop-shadow(0 0 10px rgba(255, 107, 107, 0.5)); }
      to { filter: drop-shadow(0 0 20px rgba(255, 142, 83, 0.8)); }
    }
    
    .subtitle {
      color: #ffb347;
      font-size: 1.2em;
      font-weight: 500;
    }
    
    .produtos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 25px;
      padding: 20px 0;
    }
    
    .produto-card {
      background: rgba(20, 20, 20, 0.9);
      backdrop-filter: blur(10px);
      border-radius: 15px;
      padding: 25px;
      border: 2px solid rgba(255, 107, 107, 0.2);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    
    .produto-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(255, 142, 83, 0.1));
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .produto-card:hover {
      transform: translateY(-5px);
      border-color: #ff6b6b;
      box-shadow: 0 10px 40px rgba(255, 107, 107, 0.4);
    }
    
    .produto-card:hover::before {
      opacity: 1;
    }
    
    .produto-header {
      position: relative;
      z-index: 1;
      margin-bottom: 20px;
    }
    
    .produto-nome {
      font-size: 1.4em;
      font-weight: bold;
      color: #fff;
      margin-bottom: 15px;
    }
    
    .produto-preco {
      font-size: 2em;
      font-weight: bold;
      background: linear-gradient(45deg, #ff6b6b, #ff8e53);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 20px;
    }
    
    .btn-comprar {
      display: block;
      width: 100%;
      padding: 15px;
      background: linear-gradient(135deg, #ff6b6b, #ff8e53);
      color: white;
      text-decoration: none;
      text-align: center;
      border-radius: 10px;
      font-weight: bold;
      font-size: 1.1em;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;
      position: relative;
      z-index: 1;
    }
    
    .btn-comprar:hover {
      transform: scale(1.05);
      box-shadow: 0 5px 25px rgba(255, 107, 107, 0.6);
      background: linear-gradient(135deg, #ff8e53, #feca57);
    }
    
    footer {
      text-align: center;
      padding: 40px 20px;
      margin-top: 60px;
      color: #888;
      border-top: 1px solid rgba(255, 107, 107, 0.2);
    }
    
    @media (max-width: 768px) {
      h1 { font-size: 2em; }
      .produtos-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="bg-overlay"></div>
  
  <div class="container">
    <header>
      <h1>🔥 Premium Digital Products 🔥</h1>
      <p class="subtitle">🌶️ Exclusive high-quality content that's on fire! 💥</p>
    </header>
    
    <div class="produtos-grid">
  `;
  
  produtos.forEach(p => {
    const paypalLink = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick` +
      `&business=${PAYPAL_EMAIL}` +
      `&item_name=${encodeURIComponent(p.nome)}` +
      `&amount=${p.preco}` +
      `&currency_code=USD` +
      `&notify_url=${SITE_URL}/ipn` +
      `&return=${SITE_URL}/sucesso/${p.id}`;
    
    html += `
      <div class="produto-card">
        <div class="produto-header">
          <div class="produto-nome">${p.nome}</div>
          <div class="produto-preco">$${p.preco.toFixed(2)}</div>
        </div>
        <a href="${paypalLink}" class="btn-comprar">
          🔥 Buy Now 💳
        </a>
      </div>
    `;
  });
  
  html += `
    </div>
    
    <footer>
      <p>© 2024 Premium Digital Products. All rights reserved.</p>
      <p style="margin-top: 10px; font-size: 0.9em;">🔒 Secure payments via PayPal</p>
    </footer>
  </div>
</body>
</html>
  `;
  
  res.send(html);
});

// =============================== 
// PAYPAL IPN (CONFIRMAÇÃO)
// =============================== 
app.post("/ipn", (req, res) => {
  const pagamento = {
    txn_id: req.body.txn_id,
    payer_email: req.body.payer_email,
    item_name: req.body.item_name,
    payment_status: req.body.payment_status,
    mc_gross: req.body.mc_gross
  };
  
  if (pagamento.payment_status === "Completed") {
    const dados = JSON.parse(fs.readFileSync(DB_FILE));
    dados.push(pagamento);
    fs.writeFileSync(DB_FILE, JSON.stringify(dados, null, 2));
  }
  
  res.status(200).send("OK");
});

// =============================== 
// SUCESSO (VERIFICA PAGAMENTO)
// =============================== 
app.get("/sucesso/:id", (req, res) => {
  const produto = produtos.find(p => p.id == req.params.id);
  if (!produto) return res.send("Product not found");
  
  const pagamentos = JSON.parse(fs.readFileSync(DB_FILE));
  const pago = pagamentos.find(p => 
    p.item_name === produto.nome && p.payment_status === "Completed"
  );
  
  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Payment Status</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
      color: #fff;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .status-box {
      background: rgba(20, 20, 20, 0.9);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      padding: 50px;
      border: 2px solid rgba(255, 107, 107, 0.3);
      text-align: center;
      max-width: 500px;
      width: 100%;
    }
    .icon { font-size: 5em; margin-bottom: 20px; }
    h1 { font-size: 2em; margin-bottom: 20px; }
    .btn {
      display: inline-block;
      padding: 15px 40px;
      background: linear-gradient(135deg, #ff6b6b, #ff8e53);
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-weight: bold;
      font-size: 1.1em;
      margin-top: 30px;
      transition: all 0.3s ease;
    }
    .btn:hover {
      transform: scale(1.05);
      box-shadow: 0 5px 20px rgba(255, 107, 107, 0.5);
    }
    .waiting { color: #ffd700; }
    .success { color: #00ff88; }
  </style>
</head>
<body>
  <div class="status-box">
  `;
  
  if (!pago) {
    html += `
      <div class="icon waiting">⏳</div>
      <h1>Payment Processing</h1>
      <p>Waiting for PayPal confirmation...</p>
      <a href="/" class="btn">Back to Home</a>
    `;
  } else {
    html += `
      <div class="icon success">✅</div>
      <h1>Payment Confirmed! 🔥</h1>
      <p style="margin: 20px 0;">Thank you for your purchase</p>
      <a href="${produto.mega}" class="btn" target="_blank">🔗 Access Product</a>
      <br>
      <a href="/" class="btn" style="background: rgba(255,255,255,0.1); margin-top: 15px;">Back to Home</a>
    `;
  }
  
  html += `
  </div>
</body>
</html>
  `;
  
  res.send(html);
});

// =============================== 
// START
// =============================== 
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});     