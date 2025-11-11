import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  if (req.method === "POST") {
    //فحص على body
    if (req.body.length != 0) {
      let { name, midTirm, Final, Activities } = req.body;
      let message = " ";
      if (name != "" || name != null) {
        if (midTirm >= 0 && midTirm <= 30) {
          if (Final >= 0 && Final <= 50) {
            if (Activities >= 0 && Activities <= 20) {
              // الاتصال بقاعدة البيانات
              const client = await MongoClient.connect(
                "mongodb+srv://raofayounis:RR750RR175@cluster0.nidu3nl.mongodb.net/"
              );
              const db = client.db("MarksDB"); // انشاء داتا بيز في المونجو
              const marksCollection = db.collection("marks");

              // إدخال البيانات من body
              const insertResult = await marksCollection.insertOne(req.body);

              // إغلاق الاتصال بعد الانتهاء
              await client.close();

              // إرسال الرد
              return res.status(200).json({
                data: req.body,
                result: insertResult,
              });
            } else {
              message = "Activities mark must be between 0 & 20" ;
            }
          } else{ 
            message = "final mark must be between 0 & 50" ;
          }
        } else{
          message = "mid mark must be between 0 & 30" ;
        }
      } else{
        message = "name must not be empty" ;
      }

      return res.status(200).json({
        message: message,
      });
    } else{
      res.status(400).json({
        message: "Enter requiered data",
      });
    }
  } else {
    res.status(405).json({
      //method not allowed
      data: false,
      result: "method not allowed",
    });
  }
}
