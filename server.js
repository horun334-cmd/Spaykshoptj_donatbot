
require("dotenv").config();

const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();
const port = process.env.PORT || 3000;

// Папки и файлы
const uploadsDir = path.join(__dirname, "uploads");
const productImagesDir = path.join(uploadsDir, "products");
const ordersFile = path.join(__dirname, "orders.json");

fs.mkdirSync(uploadsDir, { recursive: true });
fs.mkdirSync(productImagesDir, { recursive: true });

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads/products", express.static(productImagesDir));

// Работа с заказами
function readOrders() {
  try {
    const data = JSON.parse(fs.readFileSync(ordersFile, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
}

// Уведомление администратора в Telegram
async function notifyAdmin(message) {
  if (!process.env.BOT_TOKEN || !process.env.ADMIN_CHAT_ID) {
    return;
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.ADMIN_CHAT_ID,
          text: message
        })
      }
    );

    if (!response.ok) {
      console.error("Telegram notification error:", response.status);
    }
  } catch (error) {
    console.error("Telegram notification failed:", error.message);
  }
}

// Настройки магазина
app.get("/api/config", (req, res) => {
  res.json({
    shopName: "Spaykshop.tj 🇹🇯",
    paymentNumber: "+992053640808",
    banks: ["Dushanbe City", "Alif"]
  });
});

// Проверка UID
app.post("/api/check-uid", async (req, res) => {
  const uid = String(req.body.uid || "").trim();

  if (!/^[0-9]{6,14}$/.test(uid)) {
    return res.status(400).json({
      error: "Введите корректный UID (6–14 цифр)."
    });
  }

  if (
    process.env.UID_LOOKUP_ENABLED !== "true" ||
    !process.env.UID_API_URL ||
    !process.env.UID_API_KEY
  ) {
    return res.status(503).json({
      error: "Проверка ника пока не подключена."
    });
  }

  try {
    const response = await fetch(process.env.UID_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.UID_API_KEY}`
      },
      body: JSON.stringify({ uid })
    });

    if (!response.ok) {
      throw new Error("UID provider error");
    }

    const data = await response.json();
    const nickname = data.nickname || data.name;

    if (!nickname) {
      throw new Error("Nickname missing");
    }

    res.json({ uid, nickname });
  } catch (error) {
    console.error("UID check error:", error.message);

    res.status(502).json({
      error: "Не удалось проверить UID. Попробуйте позже."
    });
  }
});

// Загрузка чека заказа
const receiptUpload = multer({
  dest: uploadsDir,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Чек должен быть изображением JPG, PNG или WEBP."));
    }

    cb(null, true);
  }
});

// Создание заявки
app.post("/api/orders", receiptUpload.single("receipt"), async (req, res) => {
  try {
    const {
      uid,
      nickname,
      items,
      total,
      bank,
      telegramUser
    } = req.body;

    if (!uid || !nickname || !items || !total || !bank || !req.file) {
      return res.status(400).json({
        error: "Заполните данные и прикрепите чек."
      });
    }

    if (!/^[0-9]{6,14}$/.test(String(uid))) {
      return res.status(400).json({
        error: "Неверный UID."
      });
    }

    if (!["Dushanbe City", "Alif"].includes(bank)) {
      return res.status(400).json({
        error: "Неизвестный банк."
      });
    }

    const parsedItems = JSON.parse(items);
    const orderTotal = Number(total);

    if (
      !Array.isArray(parsedItems) ||
      parsedItems.length === 0 ||
      !Number.isFinite(orderTotal) ||
      orderTotal <= 0
    ) {
      return res.status(400).json({
        error: "Некорректная корзина или сумма."
      });
    }

    const order = {
      id: crypto.randomUUID().slice(0, 8).toUpperCase(),
      uid: String(uid),
      nickname: String(nickname),
      items: parsedItems,
      total: orderTotal,
      bank,
      telegramUser: telegramUser || "не указан",
      receipt: req.file.filename,
      status: "Ожидает проверки",
      createdAt: new Date().toISOString()
    };

    const allOrders = readOrders();
    allOrders.unshift(order);
    saveOrders(allOrders);

    await notifyAdmin(
      `🧾 Новый заказ #${order.id}\n` +
      `UID: ${order.uid}\n` +
      `Ник: ${order.nickname}\n` +
      `Сумма: ${order.total.toFixed(2)} с.\n` +
      `Банк: ${order.bank}\n` +
      `Пользователь: ${order.telegramUser}\n` +
      `Чек сохранён на сервере.\n` +
      `Проверьте поступление денег вручную.`
    );

    res.json({
      ok: true,
      orderId: order.id,
      status: order.status
    });

  } catch (error) {
    console.error("Order error:", error);

    res.status(500).json({
      error: "Не удалось создать заказ."
    });
  }
});

// Проверка работы сервера
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// Получение товаров Topup.tj и расчёт цены с наценкой 15%
app.get("/api/topup/products", async (req, res) => {
  const key = process.env.TOPUP_API_KEY;

  if (!key) {
    return res.status(503).json({
      error: "TOPUP_API_KEY не настроен."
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
      console.error("Topup API error:", response.status);

      return res.status(502).json({
        error: "Ошибка получения товаров Topup.tj."
      });
    }

    if (!Array.isArray(data.products)) {
      return res.status(502).json({
        error: "Topup.tj вернул неверный каталог."
      });
    }

    data.products = data.products.map(product => ({
      ...product,
      packs: (product.packs || []).map(pack => {
        const wholesale = Number(pack.wholesale_minor);
        const minimum = Number(pack.min_retail_minor);

        if (
          !Number.isSafeInteger(wholesale) ||
          !Number.isSafeInteger(minimum) ||
          wholesale < 0 ||
          minimum < 0
        ) {
          return {
            ...pack,
            retail_minor: null
          };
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

    res.json(data);

  } catch (error) {
    console.error("Topup API error:", error.message);

    res.status(502).json({
      error: "Не удалось связаться с Topup.tj."
    });
  }
});

// Настройка загрузки фотографий товаров
const imageUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, productImagesDir);
    },
    filename: (req, file, cb) => {
      const id = String(req.params.id || "");
      const extension = path.extname(file.originalname).toLowerCase();

      cb(null, id + extension);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Разрешены только JPG, PNG и WEBP."));
    }

    cb(null, true);
  }
});

// Проверка пароля администратора фотографий
function checkImageAdmin(req, res, next) {
  const savedKey = process.env.IMAGE_ADMIN_KEY;
  const sentKey = req.get("X-Image-Admin-Key") || "";

  if (
    !savedKey ||
    sentKey.length !== savedKey.length ||
    !crypto.timingSafeEqual(
      Buffer.from(sentKey),
      Buffer.from(savedKey)
    )
  ) {
    return res.status(403).json({
      error: "Нет доступа."
    });
  }

  next();
}

// Проверка ID товара
function checkProductId(req, res, next) {
  if (!/^[a-f0-9-]{10,80}$/i.test(req.params.id)) {
    return res.status(400).json({
      error: "Неверный ID товара."
    });
  }

  next();
}

// Список фотографий товаров
app.get("/api/product-images", (req, res) => {
  try {
    const files = fs.readdirSync(productImagesDir);
    const result = {};

    for (const file of files) {
      if (/\.(jpg|jpeg|png|webp)$/i.test(file)) {
        result[path.parse(file).name] =
          "/uploads/products/" + file;
      }
    }

    res.json(result);
  } catch (error) {
    console.error("Image list error:", error.message);

    res.status(500).json({
      error: "Не удалось получить фотографии."
    });
  }
});

// Загрузка или замена фотографии
app.post(
  "/api/product-images/:id",
  checkImageAdmin,
  checkProductId,
  imageUpload.single("image"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        error: "Выберите изображение."
      });
    }

    // Удаляем старую фотографию с другим расширением
    const files = fs.readdirSync(productImagesDir);

    for (const file of files) {
      if (
        path.parse(file).name === req.params.id &&
        file !== req.file.filename
      ) {
        fs.unlinkSync(path.join(productImagesDir, file));
      }
    }

    res.json({
      ok: true,
      message: "Изображение загружено."
    });
  }
);

// Удаление фотографии
app.delete(
  "/api/product-images/:id",
  checkImageAdmin,
  checkProductId,
  (req, res) => {
    try {
      const files = fs.readdirSync(productImagesDir);
      let deleted = false;

      for (const file of files) {
        if (path.parse(file).name === req.params.id) {
          fs.unlinkSync(path.join(productImagesDir, file));
          deleted = true;
        }
      }

      res.json({
        ok: true,
        deleted
      });

    } catch (error) {
      console.error("Image delete error:", error.message);

      res.status(500).json({
        error: "Не удалось удалить фотографию."
      });
    }
  }
);

// Обработка ошибок загрузки файлов
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      error: "Ошибка загрузки файла. Максимальный размер — 5 МБ."
    });
  }

  if (error) {
    return res.status(400).json({
      error: error.message || "Ошибка запроса."
    });
  }

  next();
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Spaykshop running on port ${port}`);
});
      
