
import { createContext, useContext, useEffect, useState } from "react";
import { DeckOfCardsService } from "../../services/deckOfCardsAPIService";
import GameService from "../../services/gameService";
import { GameContextType, GameHistoryItem, GameOutcome } from "../../services/types/gameTypes";
import { DeckAPIResponse, DrawnCard } from "../../services/types/deckOfCardsTypes";
import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import { useContract, useContractEvents, useContractRead, useContractWrite, useThirdwebConnectedWalletContext, useWallet } from "@thirdweb-dev/react";


const GameContext = createContext<GameContextType>({} as GameContextType);



export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }: any) => {
    
    
    const [animationTimeout, setAnimationTimeout] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [bet, setBet] = useState<number>(10)



    return (
        <GameContext.Provider value={{
            animationTimeout, setAnimationTimeout,
            loading, setLoading,
            bet, setBet
        }}>
            {children}
        </GameContext.Provider>
    );
};
