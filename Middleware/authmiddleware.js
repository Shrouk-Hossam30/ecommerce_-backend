const jwt = require("jsonwebtoken"); // بنستورد مكتبة JWT علشان نفك التوكن ونتأكد إنه صحيح

module.exports = (req,res,next)=>{ // بنعمل middleware علشان يتحقق من التوكن قبل ما يدخل على route محمي

const header = req.headers.authorization;  // بنجيب ال authorization header من الطلب

if(!header){
return res.status(401).json({message:"No token"});
}

const token = header.split(" ")[1];   // عادة بيكون "Bearer token"، فبنقسم ونجيب الجزء التاني

const decoded = jwt.verify(token,process.env.JWT_SECRET);

req.user = decoded;    // بنحط البيانات في req.user علشان نقدر نستخدمها في باقي الكود

next();

};