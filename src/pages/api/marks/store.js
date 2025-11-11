import { MongoClient } from "mongodb";

export default async function handler(req, res) {
  if (req.method === "POST") {
    if (req.body && Object.keys(req.body).length !== 0) {
      let { name, midTirm, Final, Activities } = req.body;
      let message = "";

      if (!name) {
        message = "Name must not be empty";
      } else if (midTirm < 0 || midTirm > 30) {
        message = "Mid-term mark must be between 0 & 30";
      } else if (Final < 0 || Final > 50) {
        message = "Final mark must be between 0 & 50";
      } else if (Activities < 0 || Activities > 20) {
        message = "Activities mark must be between 0 & 20";
      }

      if (message) {
        return res.status(400).json({ message });
      }

      // الاتصال بقاعدة البيانات
      const client = await MongoClient.connect(
        "mongodb+srv://raofayounis:RR750RR175@cluster0.nidu3nl.mongodb.net/"
      );
      const db = client.db("MarksDB");
      const marksCollection = db.collection("marks");

      // إدخال البيانات
      const insertResult = await marksCollection.insertOne({
        name,
        midTirm,
        Final,
        Activities,
      });

      // جلب الوثيقة المضافة كاملة مع _id
      const insertedDocument = await marksCollection.findOne({
        _id: insertResult.insertedId,
      });

      await client.close();

      return res.status(200).json({
        data: insertedDocument,
      });
    } else {
      return res.status(400).json({ message: "Enter required data" });
    }
  } else {
    return res.status(405).json({ message: "Method not allowed" });
  }
}
