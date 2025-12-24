export default function handler(req, res) {
  res.status(200).json([
    {
        companyName: '渙潮科技',
        jobTitle: 'Frontend Engineer',
        startDate: '2025/01',
        endDate: '2025/11',
        projectType: '多租戶電商平台（5～10 客戶）',
        skill: ['Vue3', 'Nuxt3', 'Pinia', 'Tailwind CSS', 'GSAP', 'i18n'],
        content: [
            '使用多租戶架構維運多網站，使開發效率提升 40%',
            '將重複邏輯模組化，提升維護效率 30%，減少客製化差異造成的錯誤',
            '開發商品頁、行銷頁、會員功能、活動頁等 UI',
            '與 PM 對接需求並主動規劃可復用模組',
            '使用 GSAP 增加互動體驗，如滾動動畫與分段觸發'
        ]
    },
    {
        companyName: '渙潮科技',
        jobTitle: 'Frontend Engineer',
        startDate: '2025/01',
        endDate: '2025/11',
        projectType: '多租戶電商平台（5～10 客戶）',
        skill: ['Vue3', 'Nuxt3', 'Pinia', 'Tailwind CSS', 'GSAP', 'i18n'],
        content: [
            '使用多租戶架構維運多網站，使開發效率提升 40%',
            '將重複邏輯模組化，提升維護效率 30%，減少客製化差異造成的錯誤',
            '開發商品頁、行銷頁、會員功能、活動頁等 UI',
            '與 PM 對接需求並主動規劃可復用模組',
            '使用 GSAP 增加互動體驗，如滾動動畫與分段觸發'
        ]
    },
    {
        companyName: '禾多移動多媒體',
        jobTitle: 'JavaScript Engineer',
        startDate: '2023/05',
        endDate: '2024/10',
        projectType: 'SaaS 廣告產品',
        skill: ['JavaScript', 'HTML', 'CSS'],
        content: [
            '維護「猜你喜歡」廣告產品，將廣告顯示速度由 5–10 秒提升至 3–5 秒',
            '優化設定檔架構 → 從「個別設定」改為「一致化設定 + 客製化選項」',
            '新增廣告版位排序與配置選項',
            '與產品研究員合作進行產品效果測試',
            '與 PM 對接日常需求、追蹤功能進度'
        ]
    },
    {
        companyName: '辛太科技',
        jobTitle: 'RD',
        startDate: '2020/09',
        endDate: '2022/10',
        projectType: 'MVC 系統平台開發',
        skill: ['C#', 'MVC', 'HTML', 'HTML Canvas', 'GemBox.Document', 'CSS', 'jQuery'],
        content: [
            '使用 C# 與 MVC 架構維護平台功能',
            '使用 HTML Canvas 實作 2D 平面圖註記系統',
            '整合「台北市政府共通簡訊平台 API」',
            '使用 GemBox.Document 將文件套用範本自動生成',
        ]
    },
  ]);
}