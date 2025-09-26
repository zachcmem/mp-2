import styled from "styled-components";
import type {Player} from "../interfaces/Players.ts";

const AllPlayersDiv=styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    background-color: black;
`;

const SinglePlayerDiv=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: darkred;
    color: white;
    border: 3px groove solid;
    font: italic small-caps bold calc(2px + 1vw) Arial, fantasy;
    text-align: center;
`;

export default function Players(props : { data:Player[] } ){
    return (
        <AllPlayersDiv >
            {
                props.data.map((player: Player) =>
                    <SinglePlayerDiv key={player.playerID}>
                        <h2>{player.playerName}</h2>
                        <h2> {player.position}</h2>
                        <p>TEAM: {player.team}</p>
                        <p>AGE: {player.age}</p>
                        <p>GAME: {player.games}</p>
                        <p>POINTS: {player.points}</p>
                    </SinglePlayerDiv>
                )
            }
        </AllPlayersDiv>
    )
}