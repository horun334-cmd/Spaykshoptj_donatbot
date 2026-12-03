require("dotenv").config();
const express=require("express");
const multer=require("multer");
const path=require("path");
const fs=require("fs");
const crypto=require("crypto");
const app=express();
const upload=multer({dest:"uploads/",limits:{fileSize:5*1024*1024}});
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
const ordersFile=path.join(__dirname,"orders.json");
function readOrders(){try{return JSON.parse(fs.readFileSync(ordersFile,"utf8"))}catch{return []}}
function saveOrders(x){fs.writeFileSync(ordersFile,JSON.stringify(x,null,2))}
async function notifyAdmin(text){
  if(!process.env.BOT_TOKEN||!process.env.ADMIN_CHAT_ID)return;
  try{await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,{
    method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({chat_id:process.env.ADMIN_CHAT_ID,text})
  })}catch(e){console.error("Telegram notification failed:",e.message)}
}
app.get("/api/config",(req,res)=>res.json({
  shopName:"Spaykshop.tj 🇹🇯",
  paymentNumber:"+992053640808",
  banks:["Dushanbe City","Alif"]
}));
app.post("/api/check-uid",async(req,res)=>{
  const uid=String(req.body.uid||"").trim();
  if(!/^[0-9]{6,14}$/.test(uid))return res.status(400).json({error:"Введите корректный UID (6–14 цифр)."});
  if(process.env.UID_LOOKUP_ENABLED!=="true"||!process.env.UID_API_URL||!process.env.UID_API_KEY)
    return res.status(503).json({error:"Проверка ника пока не подключена. Добавьте API-провайдера Free Fire в .env. Мы не будем показывать выдуманный ник."});
  try{
    const r=await fetch(process.env.UID_API_URL,{
      method:"POST",headers:{"content-type":"application/json","authorization":`Bearer ${process.env.UID_API_KEY}`},
      body:JSON.stringify({uid})
    });
    if(!r.ok)throw new Error("UID provider error");
    const data=await r.json();
    const nickname=data.nickname||data.name;
    if(!nickname)throw new Error("Nickname missing");
    res.json({uid,nickname});
  }catch(e){res.status(502).json({error:"Не удалось проверить UID. Попробуйте позже."})}
});
app.post("/api/orders",upload.single("receipt"),async(req,res)=>{
  try{
    const {uid,nickname,items,total,bank,telegramUser}=req.body;
    if(!uid||!nickname||!items||!total||!bank||!req.file)
      return res.status(400).json({error:"Заполните данные и прикрепите чек."});
    if(!["Dushanbe City","Alif"].includes(bank))return res.status(400).json({error:"Неизвестный банк."});
    const parsed=JSON.parse(items);
    if(!Array.isArray(parsed)||!parsed.length)return res.status(400).json({error:"Корзина пуста."});
    const order={id:crypto.randomUUID().slice(0,8).toUpperCase(),uid,nickname,items:parsed,total:Number(total),bank,telegramUser:telegramUser||"не указан",receipt:req.file.filename,status:"Ожидает проверки",createdAt:new Date().toISOString()};
    const all=readOrders();all.unshift(order);saveOrders(all);
    await notifyAdmin(`🧾 Новый заказ #${order.id}\nUID: ${uid}\nНик: ${nickname}\nСумма: ${order.total.toFixed(2)} с.\nБанк: ${bank}\nПользователь: ${order.telegramUser}\nЧек сохранён на сервере. Проверьте поступление денег вручную.`);
    res.json({ok:true,orderId:order.id,status:order.status});
  }catch(e){console.error(e);res.status(500).json({error:"Не удалось создать заказ."})}
});
app.get("/health",(req,res)=>res.json({ok:true}));


app.get("/api/topup/products", async (req, res) => {
  const key = process.env.TOPUP_API_KEY;

  if (!key) {
    return res.status(503).json({
      error: "TOPUP_API_KEY не настроен"
    });
  }

  try {
    const response = await fetch(
      "https://topup.tj/api/partner-api/v1/products",
      {
        method: "GET",
        headers: {
          "X-Api-Key": key,
          "Accept": "application/json"
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Ошибка Topup.tj",
        detail: data
      });
    }

    if (Array.isArray(data.products)) {
      data.products = data.products.map(product => ({
        ...product,
        packs: (product.packs || []).map(pack => {
          const wholesale = Number(pack.wholesale_minor);
          const minimum = Number(pack.min_retail_minor);

          if (
            !Number.isSafeInteger(wholesale) ||
            !Number.isSafeInteger(minimum)
          ) {
            return { ...pack, retail_minor: null };
          }

          return {
            ...pack,
            retail_minor: Math.max(
              Math.ceil(wholesale * 1.15),
              minimum
            )
          };
        })
      }));
    }

    res.json(data);

  } catch (error) {
    console.error("Topup API error:", error);
    res.status(502).json({
      error: "Не удалось связаться с Topup.tj"
    });
  }
});

  }

  try {
    const response = await fetch(
      "https://topup.tj/api/partner-api/v1/products",
      {
        method: "GET",
        headers: {
          "X-Api-Key": key,
          "Accept": "application/json"
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Ошибка Topup.tj",
        detail: data
      });
    }

    res.json(data);
  } catch (error) {
    console.error("Topup API error:", error.message);

    res.status(502).json({
      error: "Не удалось связаться с Topup.tj"
    });
  }
});

// Загрузка изображений товаров
const productImagesDir = path.join(__dirname, "uploads", "products");
fs.mkdirSync(productImagesDir, { recursive: true });

const imageUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, productImagesDir),
    filename: (req, file, cb) => {
      const id = String(req.params.id || "");
      cb(null, id + path.extname(file.originalname).toLowerCase());
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return cb(new Error("Разрешены только JPG, PNG и WEBP"));
    }
    cb(null, true);
  }
});

// Проверка пароля администратора
function checkImageAdmin(req, res, next) {
  const savedKey = process.env.IMAGE_ADMIN_KEY;
  const sentKey = req.get("X-Image-Admin-Key") || "";

  if (!savedKey || sentKey.length !== savedKey.length ||
      !crypto.timingSafeEqual(Buffer.from(sentKey), Buffer.from(savedKey))) {
    return res.status(403).json({ error: "Нет доступа" });
  }
  next();
}

// Список изображений товаров
app.get("/api/product-images", (req, res) => {
  const files = fs.readdirSync(productImagesDir);
  const result = {};
  for (const file of files) {
    if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
      result[path.parse(file).name] = "/uploads/products/" + file;
    }
  }
  res.json(result);
});

// Загрузка или замена изображения
app.post(
  "/api/product-images/:id",
  checkImageAdmin,(req, res, next) => {
  if (!/^[a-f0-9-]{10,80}$/i.test(req.params.id)) {
    return res.status(400).json({ error: "Неверный ID товара" });
  }
  next();
},
  imageUpload.single("image"),
  (req, res) => {
    if (!/^[a-f0-9-]{10,80}$/i.test(req.params.id)) {
      return res.status(400).json({ error: "Неверный ID товара" });
    }
    if (!req.file) {
      return res.status(400).json({ error: "Выберите изображение" });
    }
    res.json({ ok: true, message: "Изображение загружено" });
  }
);

// Удаление изображения
app.delete("/api/product-images/:id", checkImageAdmin, (req, res) => {
  if (!/^[a-f0-9-]{10,80}$/i.test(req.params.id)) {
    return res.status(400).json({ error: "Неверный ID товара" });
  }
  const files = fs.readdirSync(productImagesDir);
  for (const file of files) {
    if (path.parse(file).name === req.params.id) {
      fs.unlinkSync(path.join(productImagesDir, file));
    }
  }
  res.json({ ok: true });
});

// Отдача загруженных изображений
app.use("/uploads/products", express.static(productImagesDir));
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Spaykshop running on http://localhost:${port}`);
});
