import { GameHistoryItem } from "./gameTypes";

export type ThirdWebContextValue = {
    contract: any;
    showTable: {
        showTable: any;
        isLoadingShowTable: boolean;
        errorShowTable: any;
    };
    roundInProgress: {
        roundInProgress: any;
        isLoadingRoundInProgress: any;
        errorRoundInProgress: any;
    }
    startGame: {
        startGame: any;
        startGameIsLoading: boolean;
        startGameError: any;
    };
    placeBet: {
        placeBet: any;
        placeBetisLoading: boolean;
        placeBetError: any;
    };
    hit: {
        hit: any;
        hitisLoading: boolean;
        hitError: any;
    };
    stand: {
        stand: any;
        standisLoading: boolean;
        standError: any;
    };
    cashOut: {
        cashOut: any;
        cashOutIsLoading: boolean;
        cashOutError: any;
    };
    topUp: {
        topUp: any;
        topUpIsLoading: boolean;
        topUpError: any;
    };
    useGetDrawnCard: CallableFunction,
    history: GameHistoryItem[],
    setHistory: Function,
    gameStarted: boolean,
    setGameStarted: Function
}