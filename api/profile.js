export default function handler(req, res) {
  res.status(200).json({
    surname: 'Chen',
    name: 'Kent',
    position: 'Frontend Engineer',
    summary: `我擅長使用 Vue / Nuxt 打造穩定、可維護、具互動性的前端介面。
在多租戶架構、UI 動畫與模組化開發上有實務經驗，
目前持續精進前端技術並建立個人作品集中。`
  });
}