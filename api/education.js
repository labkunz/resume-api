export default function handler(req, res) {
  res.status(200).json([
    {
        school: '銘傳大學',
        department: '資訊工程',
        degree: '碩士',
        startDate: '2016/09',
        endDate: '2018/09',
    },
    {
        school: '銘傳大學',
        department: '資訊工程',
        degree: '學士',
        startDate: '2012/09',
        endDate: '2016/07',
    },
  ]);
}