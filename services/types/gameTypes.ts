import { SmartContract } from "@thirdweb-dev/sdk";
import { DeckAPIResponse, DrawnCard } from "./deckOfCardsTypes";


export enum Bets {
    Bet5 = 5,
    Bet10 = 10,
    Bet25 = 25,
    Bet100 = 100
}

// Define enums for possible outcomes
export enum GameOutcome {
    PlayerWin = "Player wins",
    DealerWin = "Dealer wins",
    PlayerBust = "Player busts",
    DealerBust = "Dealer busts",
    PlayerAndDealerBust = "Both players bust",
    Tie = "It's a tie",
    Undefined = "Undefined"
};


export interface GameHistoryItem {
    outcome: string;
    bet: number;
    datetime: string;
}




// write  a type for the context
export type GameContextType = {
    
    animationTimeout: boolean,
    setAnimationTimeout: (value: boolean) => void,
    loading: boolean,
    setLoading: Function,
    bet: number,
    setBet: Function
   
}