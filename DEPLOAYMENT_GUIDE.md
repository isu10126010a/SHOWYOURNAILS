
# 🚀 如何將您的「秀 Your Nails」美甲計價網站發佈到 GitHub？

這是一個單頁面應用程式 (SPA)，非常適合使用 **GitHub Pages** 免費託管。

### 第一步：準備 GitHub 帳號
1. 註冊或登入 [GitHub](https://github.com/)。
2. 點擊右上角 "+" 號，選擇 **New repository**。
3. 儲存庫名稱填寫：`nail-calc` (或任何你喜歡的名字)。
4. 設為 **Public**，然後點擊 **Create repository**。

### 第二步：上傳檔案
1. 在您的電腦上建立一個資料夾，放入我為您產生的所有檔案。
2. 在該資料夾開啟終端機 (Terminal/CMD)，輸入以下指令：
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Nail Calculator"
   git branch -M main
   git remote add origin https://github.com/您的用戶名/nail-calc.git
   git push -u origin main
   ```
   *(或者，您也可以直接在 GitHub 網頁介面點擊 "uploading an existing file" 手動拖放上傳檔案)*

### 第三步：開啟 GitHub Pages
1. 在 GitHub 儲存庫頁面點擊上方選單的 **Settings**。
2. 在左側選單點擊 **Pages**。
3. 在 "Build and deployment" 下方的 **Branch** 選擇 `main`，路徑選擇 `/(root)`。
4. 按下 **Save**。

### 第四步：完成！
等待約 1-3 分鐘，重新整理 Pages 頁面，您會看到一行文字：
`Your site is live at https://您的用戶名.github.io/nail-calc/`

這就是您的專屬美甲計價網址囉！您可以直接用手機瀏覽器開啟並加到主螢幕，隨時隨地幫客人計價。

---
**小提醒：**
- 本工具會將您的自定義價格儲存在瀏覽器的 `localStorage` 中，換手機或清除快取時，價格會變回預設值。
- 如果需要永久同步，建議未來可以加入雲端資料庫功能！
