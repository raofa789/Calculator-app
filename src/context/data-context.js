const { createContext, useState } = require("react");

export const dataContext = createContext({
    data:[],
    setData : () =>{}
});
 export const DataContextProvider = (props) => {
    let [data ,setData] = useState([]);
    return (
    <dataContext.Provider value={{
        data : data ,
        setData : setData
    }}
    >
        {props.children}
    </dataContext.Provider>
    );
 }