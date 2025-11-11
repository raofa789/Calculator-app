import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { useContext, useEffect, useRef } from "react";
import { dataContext } from "@/context/data-context";
import axios from "axios";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  let NameRef = useRef();
  let MidTirmRef = useRef();
  let FinalRef = useRef();
  let ActivitiesRef = useRef();

  let appContext = useContext(dataContext);

  let fetchData = () => {
    axios
      .get("/api/marks")
      .then((response) => {
        console.log(response);
        appContext.setData(response.data.data);
        console.log("DATA RECEIVED:", response.data.data);

      })
      .catch((error) => {});
  };
  useEffect(fetchData, []);
  let onSubmitHandler = (event) => {
    event.preventDefault();
    if (checkData()) {
      save();
      clear();
    }
  };
  let checkData = () => {
    if (
      NameRef.current.value !== "" &&
      MidTirmRef.current.value !== "" &&
      FinalRef.current.value !== "" &&
      ActivitiesRef.current.value !== ""
    ) {
      return true;
    }
    alert("Enter Required Data");
    return false;
  };
  let save = () => {
    const student = {
      name: NameRef.current.value,
      midTirm: MidTirmRef.current.value,
      Final: FinalRef.current.value,
      activities: ActivitiesRef.current.value,
    };
    
    axios
      .post("/api/marks/store", student)
      .then((response) => {
        appContext.setData((prevState) => {
          return [response.data.data, ...prevState];
        });
      })
      .catch((error) => {
        if (error.response.status == 400) {
          alert(error.response.data.message);
        } else {
          alert("sth went wrong , try again");
        }
      })
      .finally(() => {});
  };

  let clear = () => {
    NameRef.current.value = "";
    MidTirmRef.current.value = "";
    FinalRef.current.value = "";
    ActivitiesRef.current.value = "";
  };

  let OnDeleteHandler = (id) => {
    axios
      .delete(`/api/marks/delete/${id}`)
      .then((response) => {
         let fillteredData = appContext.data.filter(
          (element) => element._id !== id
        );
         appContext.setData(fillteredData);
      })
      .catch((error) => {});
   
  };
  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=<device-width>, initial-scale=1.0"
        />
        <title>Document</title>
        <link
          rel="stylesheet"
          href="http://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.0/css/all.min.css"
        />
        {/* <link rel="stylesheet" href="css/style.css" /> */}
      </Head>
      <div className="content-wrapper">
        <section className="form-section">
          <header className="form-header">
            <article className="form-header-content">
              <span className="form-title"> Avarage Calculator</span>
              <p className="form-info">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Non,
                error. Incidunt, aperiam! Aut, temporibus illum dolorem soluta
                eum maiores placeat? Sit laborum cum itaque sed labore accusamus
                quidem nam expedita!
              </p>
            </article>
            <figure className="form-header-img">
              <Image
                src="/images/calc.jpg"
                alt="Calculator"
                width={300}
                height={300}
              />
            </figure>
          </header>
          <form className="marks-form" onSubmit={onSubmitHandler}>
            <div className="form-group">
              <label htmlFor="Student-name" className="form-label">
                Student Name
              </label>
              <input
                type="text"
                id="Student-name"
                name=""
                className="form-input"
                placeholder="Enter name"
                ref={NameRef}
              />
            </div>
            <div className="form-group">
              <label htmlFor="mid-term" className="form-label">
                Mid Term
              </label>
              <input
                type="number"
                id="mid-term"
                name=""
                className="form-input"
                placeholder="Enter Mark"
                ref={MidTirmRef}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Final" className="form-label">
                Final
              </label>
              <input
                type="number"
                id="Final"
                name=""
                className="form-input"
                placeholder="Enter Mark"
                ref={FinalRef}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Activities" className="form-label">
                Activities
              </label>
              <input
                type="number"
                id="Activities"
                name=""
                className="form-input"
                placeholder="Enter Mark"
                ref={ActivitiesRef}
              />
            </div>
            <button type="submit" className="form-btn">
              SAVE
            </button>
          </form>
        </section>
        <section className="cards">
          {/* For making loop on tabel */}
          {Array.isArray(appContext.data) && appContext.data?.map((element) => {
             if (!element || !element._id) {
              return null;
             }
            return(            
            <section className="card" key={element._id}>
              <article className="card-top-content">
                <div className="card-top-content-leading">
                  <span className="name-first-char">s</span>
                  <div>
                    <span>{element.name}</span>
                    <span>{element._id}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => OnDeleteHandler(element._id)}
                >
                  <i className="fa-solid fa-xmark delete-row"></i>
                </button>
              </article>
              <article className="card-marks">
                <section className="mark-info">
                  <span>mid-term</span>
                  <span>{element.midTirm}</span>
                </section>
                <section className="mark-info">
                  <span>Final</span>
                  <span>{element.Final}</span>
                </section>
                <section className="mark-info">
                  <span>Activities</span>
                  <span>{element.Activities}</span>
                </section>
              </article>
            </section>)

})}
        </section>
      </div>
    </>
  );
}
