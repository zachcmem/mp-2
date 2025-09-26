import Players from "./components/Players.tsx";
import styled from "styled-components";
import {useEffect, useState} from "react";
import type { Player } from "./interfaces/Players.ts";

const ParentDiv=styled.div`
    width: 80vw;
    margin: auto;
    border: 5px darkgoldenrod solid;
`;

export default function App(){

    // useState Hook to store Data.
    const [data, setData] = useState<Player[]>([]);

    // useEffect Hook for error handling and re-rendering.
    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://api.server.nbaapi.com/api/playertotals?season=2025&team=HOU&page=1&pageSize=35&isPlayoff=False");
            const {data} : {data: Player[]} = await rawData.json();
            setData(data);
        }
        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was the error: " + e));
    }, [data.length]);

    return(
        <ParentDiv>
            <Players data={data}/>
        </ParentDiv>
    )

}
