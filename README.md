# মেহফিলিস্তান স্টুডিও

মেহফিলিস্তানের ভিডিও ও রিল তৈরির লোগো, 3D দৃশ্য, টেমপ্লেট, স্ক্রিপ্ট ও মিউজিক।

| ফোল্ডার | কী আছে |
|---|---|
| `brand/` | আসল লোগো ও কার্ড, ভেক্টর লোগো (`logo.svg`) |
| `music/` | দফ ও কণ্ঠের সুর (অস্থায়ী) এবং তা তৈরির কোড |
| `scripts/` | প্রতিদিনের স্ক্রিপ্ট ও আগামী বিষয়ের তালিকা |
| `studio/` | অ্যানিমেশনের কোড |

## ভিডিও তৈরি

লাগবে: Node.js, Playwright (Chromium), ffmpeg।

```bash
cd studio && npm install
bash produce.sh reel01 1072 ../music/mehfilistan_theme_reel.mp3
bash produce.sh reel02 1071 ../music/mehfilistan_theme_reel.mp3
bash produce.sh main01 3354 ../music/mehfilistan_theme_full.mp3
```

তৈরি ভিডিও `output/` ফোল্ডারে জমা হয় (মিউজিকসহ ও মিউজিক ছাড়া)। রেন্ডার মাঝপথে থামলে একই কমান্ড আবার চালালে বাকি অংশ থেকে শুরু হয়।

ফন্ট: Anek Bangla (SIL Open Font License, `studio/fonts/OFL.txt`)। লোগো ও ব্র্যান্ড মেহফিলিস্তানের সম্পত্তি।
